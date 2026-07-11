begin;

create extension if not exists pgtap with schema extensions;

select plan(19);

select has_table('public', 'profiles', 'profiles table exists');
select has_table('public', 'spaces', 'spaces table exists');
select has_table('public', 'space_members', 'space_members table exists');

insert into auth.users (
  id,
  email,
  raw_user_meta_data,
  created_at,
  updated_at
)
values
  (
    '10000000-0000-4000-8000-000000000001',
    'alex@example.test',
    '{"display_name":"Alex"}'::jsonb,
    now(),
    now()
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    'marta@example.test',
    '{"display_name":"Marta"}'::jsonb,
    now(),
    now()
  );

select results_eq(
  $$
    select count(*)::bigint
    from public.profiles
    where id in (
      '10000000-0000-4000-8000-000000000001',
      '20000000-0000-4000-8000-000000000002'
    )
  $$,
  $$ values (2::bigint) $$,
  'signup trigger creates one profile per auth user'
);

select results_eq(
  $$
    select count(*)::bigint
    from public.spaces
    where kind = 'personal'
      and created_by in (
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000002'
      )
  $$,
  $$ values (2::bigint) $$,
  'signup trigger creates one personal space per auth user'
);

select results_eq(
  $$
    select count(*)::bigint
    from public.space_members
    where role = 'owner'
      and user_id in (
        '10000000-0000-4000-8000-000000000001',
        '20000000-0000-4000-8000-000000000002'
      )
  $$,
  $$ values (2::bigint) $$,
  'each new user owns their personal space'
);

select set_config(
  'test.alex_personal_space_id',
  (
    select id::text
    from public.spaces
    where created_by = '10000000-0000-4000-8000-000000000001'
      and kind = 'personal'
  ),
  true
);

set local role authenticated;
select set_config(
  'request.jwt.claim.sub',
  '10000000-0000-4000-8000-000000000001',
  true
);
select set_config('request.jwt.claim.role', 'authenticated', true);

select results_eq(
  $$
    select count(*)::bigint
    from public.spaces
    where created_by = '20000000-0000-4000-8000-000000000002'
  $$,
  $$ values (0::bigint) $$,
  'Alex cannot read Marta personal space'
);

select results_eq(
  $$
    select count(*)::bigint
    from public.spaces
    where created_by = '10000000-0000-4000-8000-000000000001'
      and kind = 'personal'
  $$,
  $$ values (1::bigint) $$,
  'Alex can read their personal space'
);

select lives_ok(
  $$ select public.create_space('Norte Test', 'business') $$,
  'an authenticated user can create a business space through the RPC'
);

select lives_ok(
  $$
    insert into public.space_members (space_id, user_id, role, status, invited_by)
    select
      id,
      '20000000-0000-4000-8000-000000000002',
      'member',
      'active',
      '10000000-0000-4000-8000-000000000001'
    from public.spaces
    where name = 'Norte Test'
  $$,
  'an owner can add a non-owner member'
);

select set_config(
  'request.jwt.claim.sub',
  '20000000-0000-4000-8000-000000000002',
  true
);

select results_eq(
  $$
    select count(*)::bigint
    from public.spaces
    where created_by = '10000000-0000-4000-8000-000000000001'
      and kind = 'personal'
  $$,
  $$ values (0::bigint) $$,
  'Marta cannot read Alex personal space'
);

select results_eq(
  $$ select count(*)::bigint from public.spaces where name = 'Norte Test' $$,
  $$ values (1::bigint) $$,
  'Marta can read a shared business space'
);

select lives_ok(
  $$
    update public.profiles
    set active_space_id = (
      select id from public.spaces where name = 'Norte Test'
    )
    where id = '20000000-0000-4000-8000-000000000002'
  $$,
  'a member can select a shared space as active'
);

select throws_ok(
  $$
    update public.profiles
    set active_space_id = current_setting('test.alex_personal_space_id')::uuid
    where id = '20000000-0000-4000-8000-000000000002'
  $$,
  '42501',
  'new row violates row-level security policy for table "profiles"',
  'a user cannot select an inaccessible space as active'
);

select results_eq(
  $$ update public.spaces set name = 'Blocked' where name = 'Norte Test' returning name $$,
  $$ select null::text where false $$,
  'a regular member cannot rename a business space'
);

select set_config(
  'request.jwt.claim.sub',
  '10000000-0000-4000-8000-000000000001',
  true
);

select results_eq(
  $$ update public.spaces set name = 'Norte Updated' where name = 'Norte Test' returning name $$,
  $$ values ('Norte Updated'::text) $$,
  'an owner can rename their business space'
);

select throws_ok(
  $$
    delete from public.space_members
    where space_id = current_setting('test.alex_personal_space_id')::uuid
      and user_id = '10000000-0000-4000-8000-000000000001'
  $$,
  'P0001',
  'A space must retain at least one active owner',
  'the final active owner cannot leave a space orphaned'
);

set local role anon;

select throws_ok(
  $$ select * from public.profiles $$,
  '42501',
  'permission denied for table profiles',
  'anonymous clients cannot read profiles'
);

set local role postgres;

select results_eq(
  $$
    select count(*)::bigint
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname like 'private_assets_%'
  $$,
  $$ values (4::bigint) $$,
  'private storage has policies for select, insert, update and delete'
);

select * from finish();

rollback;
