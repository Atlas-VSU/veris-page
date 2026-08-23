alter table public.team_members drop constraint if exists team_members_role_check;

alter table public.team_members
  add constraint team_members_role_check
  check (role in ('lead', 'developer', 'qa', 'pm', 'consultant'));