-- ============================================================================
-- Mangalya Matrimony — Supabase PostgreSQL Schema
-- Enforces strict database-level separation between 'never-married' and
-- 'second-marriage' matrimonial categories, RBAC, RLS, and privacy controls.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Matrimonial Categories (Strict Isolation Anchor)
create table public.matrimonial_categories (
  id text primary key check (id in ('never-married', 'second-marriage')),
  name text not null,
  tagline text not null,
  description text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.matrimonial_categories (id, name, tagline, description) values
  ('never-married', 'Never Married', 'Begin Your Forever', 'Exclusively for unmarried men and women seeking their first marriage.'),
  ('second-marriage', 'Second Marriage', 'A Beautiful New Beginning', 'A respectful, welcoming space for divorced, widowed, and separated individuals.');

-- 2. Admin & User Roles (RBAC)
create type public.app_role as enum ('user', 'moderator', 'verifier', 'admin', 'super_admin');

create table public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null default 'user',
  granted_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin(uid uuid)
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from public.user_roles
    where user_id = uid and role in ('admin', 'super_admin', 'moderator', 'verifier')
  );
$$;

-- 3. User Profiles (Composite Unique Key enforces cross-table category match)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  profile_code text unique not null,
  category_id text not null references public.matrimonial_categories(id),
  created_for text not null check (created_for in ('Self', 'Son', 'Daughter', 'Brother', 'Sister', 'Relative')),
  first_name text not null,
  full_name text not null,
  gender text not null check (gender in ('Male', 'Female')),
  date_of_birth date not null,
  mobile_encrypted text not null,
  email text not null,
  marital_status text not null,
  -- Legal marriage age enforcement (India: 21 Male / 18 Female)
  constraint legal_marriage_age check (
    (gender = 'Male' and date_of_birth <= (current_date - interval '21 years')) or
    (gender = 'Female' and date_of_birth <= (current_date - interval '18 years'))
  ),
  -- Category-to-marital-status invariant
  constraint category_marital_status_match check (
    (category_id = 'never-married' and marital_status = 'Never Married') or
    (category_id = 'second-marriage' and marital_status in ('Divorced', 'Widow', 'Widower', 'Separated'))
  ),
  height_cm smallint not null check (height_cm between 130 and 220),
  religion text not null,
  community text not null,
  mother_tongue text not null,
  country text not null default 'India',
  state text not null,
  city text not null,
  education text not null,
  occupation text not null,
  annual_income text not null,
  family_type text,
  family_background text,
  family_values text,
  about_family text,
  about_me text,
  lifestyle jsonb not null default '{}'::jsonb,
  horoscope jsonb not null default '{}'::jsonb,
  -- Second Marriage specific optional fields
  previous_marital_status text,
  has_children boolean,
  children_count smallint default 0,
  children_living_with text,
  partner_acceptance jsonb not null default '{}'::jsonb,
  -- Privacy & Verification
  photo_visibility text not null default 'registered' check (photo_visibility in ('registered', 'accepted', 'shortlisted')),
  contact_visibility text not null default 'accepted' check (contact_visibility in ('accepted', 'request_only', 'hidden')),
  horoscope_visibility text not null default 'registered' check (horoscope_visibility in ('registered', 'accepted', 'hidden')),
  profile_visibility text not null default 'category_members' check (profile_visibility in ('category_members', 'paused', 'hidden')),
  approval_status text not null default 'pending' check (approval_status in ('pending', 'approved', 'rejected', 'suspended')),
  is_verified boolean not null default false,
  is_featured boolean not null default false,
  is_demo boolean not null default false,
  consent_accepted_at timestamptz not null default now(),
  completion_percent smallint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, category_id)
);

create index idx_profiles_category_approved on public.profiles (category_id, approval_status, gender);
create index idx_profiles_category_location on public.profiles (category_id, state, city);

-- 4. Partner Preferences (Strictly scoped to profile's category)
create table public.partner_preferences (
  profile_id uuid primary key,
  category_id text not null,
  min_age smallint not null default 21,
  max_age smallint not null default 45,
  min_height_cm smallint default 150,
  max_height_cm smallint default 195,
  religions text[] default '{}',
  communities text[] default '{}',
  mother_tongues text[] default '{}',
  locations text[] default '{}',
  education_levels text[] default '{}',
  occupations text[] default '{}',
  accept_marital_statuses text[] default '{}',
  accept_with_children text,
  about_partner text,
  foreign key (profile_id, category_id) references public.profiles(id, category_id) on delete cascade
);

-- 5. Private Profile Photographs (Stored in private Supabase Storage bucket)
create table public.profile_photos (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null,
  category_id text not null,
  storage_path text not null,
  is_primary boolean not null default false,
  moderation_status text not null default 'pending' check (moderation_status in ('pending', 'approved', 'rejected')),
  display_order smallint not null default 0,
  created_at timestamptz not null default now(),
  foreign key (profile_id, category_id) references public.profiles(id, category_id) on delete cascade
);

-- 6. Independent Membership Plans (Pricing nullable until finalized)
create table public.membership_plans (
  id uuid primary key default gen_random_uuid(),
  category_id text not null references public.matrimonial_categories(id),
  tier text not null check (tier in ('silver', 'gold', 'premium')),
  name text not null,
  tagline text not null,
  validity_months smallint not null default 3,
  contact_view_limit integer not null default 0,
  messaging_enabled boolean not null default false,
  priority_visibility boolean not null default false,
  personalised_assistance boolean not null default false,
  price_inr numeric(10, 2) default null, -- NULL = "Pricing Coming Soon"
  payments_enabled boolean not null default false,
  features jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (category_id, tier),
  unique (id, category_id)
);

-- 7. User Subscriptions (Composite FK prevents cross-category subscription)
create table public.user_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  category_id text not null,
  plan_id uuid not null,
  status text not null default 'enquired' check (status in ('enquired', 'active', 'expired', 'cancelled')),
  contacts_used integer not null default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (user_id, category_id) references public.profiles(id, category_id) on delete cascade,
  foreign key (plan_id, category_id) references public.membership_plans(id, category_id)
);

-- 8. Interests (Composite FKs enforce sender & receiver share category_id)
create table public.interests (
  id uuid primary key default gen_random_uuid(),
  category_id text not null,
  sender_id uuid not null,
  receiver_id uuid not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'withdrawn')),
  message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (sender_id <> receiver_id),
  unique (sender_id, receiver_id),
  foreign key (sender_id, category_id) references public.profiles(id, category_id) on delete cascade,
  foreign key (receiver_id, category_id) references public.profiles(id, category_id) on delete cascade
);

-- 9. Shortlists (Strictly within same category)
create table public.shortlists (
  user_id uuid not null,
  target_id uuid not null,
  category_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, target_id),
  foreign key (user_id, category_id) references public.profiles(id, category_id) on delete cascade,
  foreign key (target_id, category_id) references public.profiles(id, category_id) on delete cascade
);

-- 10. Private Messages (Strictly within same category + requires accepted interest)
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  category_id text not null,
  sender_id uuid not null,
  receiver_id uuid not null,
  body text not null check (length(trim(body)) > 0 and length(body) <= 2000),
  read_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (sender_id, category_id) references public.profiles(id, category_id) on delete cascade,
  foreign key (receiver_id, category_id) references public.profiles(id, category_id) on delete cascade
);

-- 11. Contact Detail Requests
create table public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  category_id text not null,
  requester_id uuid not null,
  target_id uuid not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  created_at timestamptz not null default now(),
  unique (requester_id, target_id),
  foreign key (requester_id, category_id) references public.profiles(id, category_id) on delete cascade,
  foreign key (target_id, category_id) references public.profiles(id, category_id) on delete cascade
);

-- 12. Verification Records, Reports, Blocks, Enquiries, Notifications
create table public.verification_records (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  doc_type text not null check (doc_type in ('government_id', 'education', 'employment', 'marital_status')),
  status text not null default 'pending' check (status in ('pending', 'verified', 'rejected')),
  reviewed_by uuid references auth.users(id),
  notes text,
  created_at timestamptz not null default now()
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  category_id text not null references public.matrimonial_categories(id),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reported_profile_id uuid not null references public.profiles(id) on delete cascade,
  reason text not null,
  details text,
  status text not null default 'open' check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);

create table public.blocked_users (
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  reason text,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id)
);

create table public.membership_enquiries (
  id uuid primary key default gen_random_uuid(),
  category_id text not null references public.matrimonial_categories(id),
  plan_tier text not null check (plan_tier in ('silver', 'gold', 'premium')),
  full_name text not null,
  mobile text not null,
  email text not null,
  notes text,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  category_id text not null references public.matrimonial_categories(id),
  type text not null,
  title text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.admin_settings (
  key text primary key,
  value jsonb not null,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security (RLS) — Database-Level Category Isolation
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.partner_preferences enable row level security;
alter table public.profile_photos enable row level security;
alter table public.interests enable row level security;
alter table public.shortlists enable row level security;
alter table public.messages enable row level security;
alter table public.contact_requests enable row level security;
alter table public.reports enable row level security;
alter table public.blocked_users enable row level security;
alter table public.notifications enable row level security;
alter table public.membership_plans enable row level security;
alter table public.user_subscriptions enable row level security;

-- Helper: current authenticated user's matrimonial category
create or replace function public.current_user_category()
returns text language sql stable security definer as $$
  select category_id from public.profiles where id = auth.uid();
$$;

-- Profiles: users only ever see APPROVED profiles inside their OWN category (or their own profile / admins)
create policy "profiles_select_same_category" on public.profiles
  for select using (
    id = auth.uid()
    or public.is_admin(auth.uid())
    or (
      approval_status = 'approved'
      and profile_visibility = 'category_members'
      and category_id = public.current_user_category()
      and not exists (
        select 1 from public.blocked_users b
        where (b.blocker_id = auth.uid() and b.blocked_id = profiles.id)
           or (b.blocker_id = profiles.id and b.blocked_id = auth.uid())
      )
    )
  );

create policy "profiles_update_own" on public.profiles
  for update using (id = auth.uid() or public.is_admin(auth.uid()))
  with check (category_id = (select category_id from public.profiles where id = profiles.id));

-- Interests: only participants in same category
create policy "interests_select_own" on public.interests
  for select using (sender_id = auth.uid() or receiver_id = auth.uid() or public.is_admin(auth.uid()));

create policy "interests_insert_same_category" on public.interests
  for insert with check (sender_id = auth.uid() and category_id = public.current_user_category());

-- Messages: require mutual accepted interest AND matching category
create policy "messages_select_participants" on public.messages
  for select using (sender_id = auth.uid() or receiver_id = auth.uid() or public.is_admin(auth.uid()));

create policy "messages_insert_accepted_only" on public.messages
  for insert with check (
    sender_id = auth.uid()
    and category_id = public.current_user_category()
    and exists (
      select 1 from public.interests i
      where i.category_id = messages.category_id
        and i.status = 'accepted'
        and ((i.sender_id = sender_id and i.receiver_id = receiver_id)
          or (i.sender_id = receiver_id and i.receiver_id = sender_id))
    )
  );

-- Shortlists & Notifications: strictly owner
create policy "shortlists_owner" on public.shortlists for all using (user_id = auth.uid());
create policy "notifications_owner" on public.notifications for all using (user_id = auth.uid());
create policy "membership_plans_read" on public.membership_plans for select using (is_active = true or public.is_admin(auth.uid()));
create policy "membership_plans_admin_write" on public.membership_plans for all using (public.is_admin(auth.uid()));
create policy "subscriptions_owner_or_admin" on public.user_subscriptions for select using (user_id = auth.uid() or public.is_admin(auth.uid()));
create policy "reports_create_or_admin" on public.reports for insert with check (reporter_id = auth.uid());
create policy "reports_admin_read" on public.reports for select using (public.is_admin(auth.uid()));
create policy "blocks_owner" on public.blocked_users for all using (blocker_id = auth.uid());

-- Storage note: Create a PRIVATE bucket named 'profile-photos'.
-- Use signed URLs issued via Edge Function verifying category_id, photo_visibility, and block status.
