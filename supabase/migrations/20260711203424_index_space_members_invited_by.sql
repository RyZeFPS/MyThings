create index space_members_invited_by_idx
  on public.space_members (invited_by)
  where invited_by is not null;
