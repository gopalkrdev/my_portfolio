-- Run this SQL in your Supabase SQL Editor to enable persistent cloud storage
-- for Gopal Kumar's Portfolio (Projects, Articles, Community Wall, Contact Messages).

create table if not exists portfolio_projects (
  id text primary key,
  title text not null,
  category text not null,
  status text not null,
  tagline text not null,
  overview text not null,
  problem_statement text not null default '',
  approach text not null default '',
  solution text not null default '',
  key_features jsonb not null default '[]'::jsonb,
  technical_architecture text not null default '',
  stack jsonb not null default '[]'::jsonb,
  challenges_faced text not null default '',
  what_i_learned text not null default '',
  github_url text,
  live_url text,
  accent text not null default '#3b82f6',
  created_at timestamptz not null default now()
);

create table if not exists portfolio_articles (
  id text primary key,
  title text not null,
  category text not null,
  read_time text not null default '4 min read',
  summary text not null,
  content text not null,
  tags jsonb not null default '[]'::jsonb,
  published_at timestamptz not null default now()
);

create table if not exists community_guestbook (
  id text primary key,
  name text not null,
  role_or_company text not null,
  intent text not null default 'Feedback',
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id text primary key,
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table portfolio_projects enable row level security;
alter table portfolio_articles enable row level security;
alter table community_guestbook enable row level security;
alter table contact_messages enable row level security;

-- Public read access for projects, articles, and guestbook
create policy "Public read projects" on portfolio_projects for select using (true);
create policy "Public read articles" on portfolio_articles for select using (true);
create policy "Public read guestbook" on community_guestbook for select using (true);
