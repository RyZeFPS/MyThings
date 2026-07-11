-- Hito 2: authenticated identities, tenant spaces, memberships and private files.
-- Every table exposed through the Data API has RLS enabled and explicit grants.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  avatar_path text,
  active_space_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_display_name_length
    check (char_length(btrim(display_name)) between 1 and 80)
);

create table public.spaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  kind text not null,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint spaces_name_length check (char_length(btrim(name)) between 1 and 100),
  constraint spaces_kind_valid check (kind in ('personal', 'home', 'business', 'team'))
);

create table public.space_members (
  space_id uuid not null references public.spaces (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role text not null,
  status text not null default 'active',
  invited_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (space_id, user_id),
  constraint space_members_role_valid
    check (role in ('owner', 'admin', 'manager', 'member', 'viewer')),
  constraint space_members_status_valid
    check (status in ('invited', 'active', 'suspended'))
);

alter table public.profiles
  add constraint profiles_active_space_id_fkey
  foreign key (active_space_id) references public.spaces (id) on delete set null;

create index profiles_active_space_id_idx on public.profiles (active_space_id);
create index spaces_created_by_idx on public.spaces (created_by);
create index space_members_user_id_space_id_idx
  on public.space_members (user_id, space_id)
  where status = 'active';
create index space_members_space_id_role_idx
  on public.space_members (space_id, role)
  where status = 'active';

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function private.set_updated_at();

create trigger spaces_set_updated_at
before update on public.spaces
for each row execute function private.set_updated_at();

create trigger space_members_set_updated_at
before update on public.space_members
for each row execute function private.set_updated_at();

create or replace function private.protect_last_space_owner()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  removes_active_owner boolean;
  other_active_owners integer;
begin
  -- A cascading space deletion no longer needs an owner to be preserved.
  if not exists (select 1 from public.spaces where id = old.space_id) then
    if tg_op = 'DELETE' then return old; end if;
    return new;
  end if;

  if tg_op = 'DELETE' then
    removes_active_owner := old.role = 'owner' and old.status = 'active';
  else
    removes_active_owner := old.role = 'owner'
      and old.status = 'active'
      and (new.role <> 'owner' or new.status <> 'active');
  end if;

  if not removes_active_owner then
    if tg_op = 'DELETE' then return old; end if;
    return new;
  end if;

  select count(*)
  into other_active_owners
  from public.space_members as membership
  where membership.space_id = old.space_id
    and membership.user_id <> old.user_id
    and membership.role = 'owner'
    and membership.status = 'active';

  if other_active_owners = 0 then
    raise exception 'A space must retain at least one active owner'
      using errcode = 'P0001';
  end if;

  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

revoke execute on function private.protect_last_space_owner()
from public, anon, authenticated;

create trigger space_members_protect_last_owner
before update of role, status or delete on public.space_members
for each row execute function private.protect_last_space_owner();

create or replace function private.is_space_member(target_space_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.space_members as membership
    where membership.space_id = target_space_id
      and membership.user_id = (select auth.uid())
      and membership.status = 'active'
  );
$$;

create or replace function private.has_space_role(
  target_space_id uuid,
  allowed_roles text[]
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.space_members as membership
    where membership.space_id = target_space_id
      and membership.user_id = (select auth.uid())
      and membership.status = 'active'
      and membership.role = any (allowed_roles)
  );
$$;

create or replace function private.shares_space_with(target_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.space_members as caller_membership
    join public.space_members as target_membership
      on target_membership.space_id = caller_membership.space_id
     and target_membership.status = 'active'
    where caller_membership.user_id = (select auth.uid())
      and caller_membership.status = 'active'
      and target_membership.user_id = target_user_id
  );
$$;

create or replace function private.storage_space_id(object_name text)
returns uuid
language sql
immutable
set search_path = ''
as $$
  select case
    when split_part(object_name, '/', 1) ~*
      '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      then split_part(object_name, '/', 1)::uuid
    else null
  end;
$$;

revoke execute on function private.set_updated_at() from public, anon, authenticated;
revoke execute on function private.is_space_member(uuid) from public, anon;
revoke execute on function private.has_space_role(uuid, text[]) from public, anon;
revoke execute on function private.shares_space_with(uuid) from public, anon;
revoke execute on function private.storage_space_id(text) from public, anon;
grant execute on function private.is_space_member(uuid) to authenticated;
grant execute on function private.has_space_role(uuid, text[]) to authenticated;
grant execute on function private.shares_space_with(uuid) to authenticated;
grant execute on function private.storage_space_id(text) to authenticated;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_space_id uuid;
  new_display_name text;
begin
  new_display_name := coalesce(
    nullif(btrim(new.raw_user_meta_data ->> 'display_name'), ''),
    nullif(btrim(split_part(coalesce(new.email, ''), '@', 1)), ''),
    'Usuario'
  );

  insert into public.profiles (id, display_name)
  values (new.id, left(new_display_name, 80));

  insert into public.spaces (name, kind, created_by)
  values ('Espacio de ' || left(new_display_name, 80), 'personal', new.id)
  returning id into new_space_id;

  insert into public.space_members (space_id, user_id, role, status)
  values (new_space_id, new.id, 'owner', 'active');

  update public.profiles
  set active_space_id = new_space_id
  where id = new.id;

  return new;
end;
$$;

revoke execute on function private.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function private.handle_new_user();

create or replace function public.create_space(
  space_name text,
  space_kind text default 'business'
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller_id uuid := (select auth.uid());
  new_space_id uuid;
  normalized_name text := btrim(space_name);
begin
  if caller_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  if char_length(normalized_name) not between 1 and 100 then
    raise exception 'Space name must contain between 1 and 100 characters'
      using errcode = '22023';
  end if;

  if space_kind not in ('home', 'business', 'team') then
    raise exception 'Unsupported space kind' using errcode = '22023';
  end if;

  insert into public.spaces (name, kind, created_by)
  values (normalized_name, space_kind, caller_id)
  returning id into new_space_id;

  insert into public.space_members (space_id, user_id, role, status)
  values (new_space_id, caller_id, 'owner', 'active');

  update public.profiles
  set active_space_id = new_space_id
  where id = caller_id;

  return new_space_id;
end;
$$;

revoke execute on function public.create_space(text, text) from public, anon;
grant execute on function public.create_space(text, text) to authenticated;

alter table public.profiles enable row level security;
alter table public.spaces enable row level security;
alter table public.space_members enable row level security;

create policy profiles_select_shared_space
on public.profiles
for select
to authenticated
using (
  id = (select auth.uid())
  or (select private.shares_space_with(id))
);

create policy profiles_update_self
on public.profiles
for update
to authenticated
using (id = (select auth.uid()))
with check (
  id = (select auth.uid())
  and (
    active_space_id is null
    or (select private.is_space_member(active_space_id))
  )
);

create policy spaces_select_members
on public.spaces
for select
to authenticated
using ((select private.is_space_member(id)));

create policy spaces_update_admins
on public.spaces
for update
to authenticated
using ((select private.has_space_role(id, array['owner', 'admin'])))
with check ((select private.has_space_role(id, array['owner', 'admin'])));

create policy space_members_select_members
on public.space_members
for select
to authenticated
using ((select private.is_space_member(space_id)));

create policy space_members_insert_admins
on public.space_members
for insert
to authenticated
with check (
  (select private.has_space_role(space_id, array['owner']))
  or (
    role <> 'owner'
    and (select private.has_space_role(space_id, array['owner', 'admin']))
  )
);

create policy space_members_update_admins
on public.space_members
for update
to authenticated
using (
  (select private.has_space_role(space_id, array['owner']))
  or (
    role <> 'owner'
    and (select private.has_space_role(space_id, array['owner', 'admin']))
  )
)
with check (
  (select private.has_space_role(space_id, array['owner']))
  or (
    role <> 'owner'
    and (select private.has_space_role(space_id, array['owner', 'admin']))
  )
);

create policy space_members_delete_admins
on public.space_members
for delete
to authenticated
using (
  (select private.has_space_role(space_id, array['owner']))
  or (
    role <> 'owner'
    and (select private.has_space_role(space_id, array['owner', 'admin']))
  )
);

revoke all on public.profiles from anon, authenticated;
revoke all on public.spaces from anon, authenticated;
revoke all on public.space_members from anon, authenticated;

grant select on public.profiles to authenticated;
grant update (display_name, avatar_path, active_space_id) on public.profiles to authenticated;
grant select on public.spaces to authenticated;
grant update (name) on public.spaces to authenticated;
grant select, insert, delete on public.space_members to authenticated;
grant update (role, status) on public.space_members to authenticated;

insert into storage.buckets (id, name, public)
values ('private-assets', 'private-assets', false)
on conflict (id) do update set public = false;

create policy private_assets_select_members
on storage.objects
for select
to authenticated
using (
  bucket_id = 'private-assets'
  and (select private.is_space_member(private.storage_space_id(name)))
);

create policy private_assets_insert_members
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'private-assets'
  and owner_id = (select auth.uid())::text
  and (
    select private.has_space_role(
      private.storage_space_id(name),
      array['owner', 'admin', 'manager', 'member']
    )
  )
);

create policy private_assets_update_owner
on storage.objects
for update
to authenticated
using (
  bucket_id = 'private-assets'
  and owner_id = (select auth.uid())::text
  and (
    select private.has_space_role(
      private.storage_space_id(name),
      array['owner', 'admin', 'manager', 'member']
    )
  )
)
with check (
  bucket_id = 'private-assets'
  and owner_id = (select auth.uid())::text
  and (
    select private.has_space_role(
      private.storage_space_id(name),
      array['owner', 'admin', 'manager', 'member']
    )
  )
);

create policy private_assets_delete_owner_or_admin
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'private-assets'
  and (
    owner_id = (select auth.uid())::text
    or (
      select private.has_space_role(
        private.storage_space_id(name),
        array['owner', 'admin']
      )
    )
  )
);
