create table if not exists public.appointment_requests (
  id bigint generated always as identity primary key,
  name text not null,
  phone_number text not null,
  age integer check (age is null or (age >= 0 and age <= 120)),
  gender text,
  service_required text not null,
  preferred_date date,
  message text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.appointment_requests enable row level security;

drop policy if exists "Allow public appointment submissions" on public.appointment_requests;

create policy "Allow public appointment submissions"
on public.appointment_requests
for insert
to anon
with check (
  length(trim(name)) between 2 and 120
  and length(trim(phone_number)) between 8 and 20
  and length(trim(service_required)) between 2 and 120
);

grant usage on schema public to anon;
grant insert on public.appointment_requests to anon;
grant usage, select on sequence public.appointment_requests_id_seq to anon;
