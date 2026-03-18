create table if not exists dealerships (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rooftop_count text,
  crm_name text,
  phone_system text,
  monthly_lead_volume text,
  created_at timestamptz default now()
);

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  dealership_id uuid references dealerships(id) on delete set null,
  full_name text not null,
  email text unique not null,
  role text not null check (role in ('rep','manager','owner','admin')),
  created_at timestamptz default now()
);

create table if not exists reps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  specialty text,
  close_rate numeric,
  avg_response_time_minutes integer,
  status text,
  created_at timestamptz default now()
);

create table if not exists calls (
  id text primary key,
  dealership_id uuid references dealerships(id) on delete cascade,
  caller_name text,
  caller_phone text,
  transcript text,
  recording_url text,
  call_time timestamptz,
  source text,
  created_at timestamptz default now()
);

create table if not exists leads (
  id text primary key,
  dealership_id uuid references dealerships(id) on delete cascade,
  call_id text references calls(id) on delete set null,
  buyer_name text,
  vehicle_interest text,
  intent_level text,
  urgency_level text,
  budget_range text,
  trade_in boolean,
  financing_needed boolean,
  next_step text,
  status text,
  created_at timestamptz default now()
);

create table if not exists routing_decisions (
  id uuid primary key default gen_random_uuid(),
  lead_id text references leads(id) on delete cascade,
  recommended_rep_id uuid references reps(id) on delete set null,
  reason text,
  fit_score integer,
  created_at timestamptz default now()
);

create table if not exists followups (
  id uuid primary key default gen_random_uuid(),
  lead_id text references leads(id) on delete cascade,
  generated_message text,
  channel text,
  sent_status text,
  created_at timestamptz default now()
);

create table if not exists deals (
  id uuid primary key default gen_random_uuid(),
  dealership_id uuid references dealerships(id) on delete cascade,
  lead_id text references leads(id) on delete set null,
  rep_id uuid references reps(id) on delete set null,
  value numeric,
  close_status text,
  closed_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists demo_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  dealership_name text not null,
  rooftop_count text,
  crm_name text,
  phone_system text,
  monthly_lead_volume text,
  notes text,
  created_at timestamptz default now()
);
