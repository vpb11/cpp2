-- Idempotent schema: safe to run repeatedly.

--------------------------------------------------------
--               Better-Auth core tables
--------------------------------------------------------
create table if not exists "user" (
  "id"            text primary key,
  "name"          text not null,
  "email"         text not null unique,
  "emailVerified" boolean not null default false,
  "image"         text,
  "createdAt"     timestamptz not null default now(),
  "updatedAt"     timestamptz not null default now()
);

create table if not exists "session" (
  "id"        text primary key,
  "expiresAt" timestamptz not null,
  "token"     text not null unique,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now(),
  "ipAddress" text,
  "userAgent" text,
  "userId"    text not null references "user"("id") on delete cascade
);
create index if not exists session_user_id_idx on "session"("userId");

create table if not exists "account" (
  "id"                    text primary key,
  "accountId"             text not null,
  "providerId"            text not null,
  "userId"                text not null references "user"("id") on delete cascade,
  "accessToken"           text,
  "refreshToken"          text,
  "idToken"               text,
  "accessTokenExpiresAt"  timestamptz,
  "refreshTokenExpiresAt" timestamptz,
  "scope"                 text,
  "password"              text,
  "createdAt"             timestamptz not null default now(),
  "updatedAt"             timestamptz not null default now()
);
create index if not exists account_user_id_idx on "account"("userId");

create table if not exists "verification" (
  "id"         text primary key,
  "identifier" text not null,
  "value"      text not null,
  "expiresAt"  timestamptz not null,
  "createdAt"  timestamptz not null default now(),
  "updatedAt"  timestamptz not null default now()
);
create index if not exists verification_identifier_idx on "verification"("identifier");

--------------------------------------------------------
--                   Application tables
--------------------------------------------------------
create table if not exists "task" (
  "id"        uuid primary key default gen_random_uuid(),
  "userId"    text not null references "user"("id") on delete cascade,
  "title"     text not null,
  "content"   text not null default '',
  "done"      boolean not null default false,
  "deadline"  timestamptz,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);
create index if not exists task_user_id_idx on "task"("userId", "createdAt" desc);

create or replace function set_updated_at() returns trigger as $$
begin
  new."updatedAt" = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists task_set_updated_at on "task";
create trigger task_set_updated_at
  before update on "task"
  for each row execute function set_updated_at();

-- The backend talks to Postgres directly / with the secret key, so lock these
-- tables against Supabase's public (anon/authenticated) REST API.
alter table "user"         enable row level security;
alter table "session"      enable row level security;
alter table "account"      enable row level security;
alter table "verification" enable row level security;
alter table "task"         enable row level security;
