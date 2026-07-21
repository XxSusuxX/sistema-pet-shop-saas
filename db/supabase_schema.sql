-- Supabase schema for PetFlow
-- Run these statements in the Supabase SQL editor (Dashboard → SQL) as a single migration.

-- Enable UUID generator (pgcrypto) if not present
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Profiles table (users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  phone text,
  address text,
  role text DEFAULT 'client',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Pets table
CREATE TABLE IF NOT EXISTS public.pets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  species text,
  breed text,
  birth_date date,
  sex text,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Services table
CREATE TABLE IF NOT EXISTS public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  price numeric(10,2) DEFAULT 0,
  duration_minutes integer,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Appointments table
CREATE TABLE IF NOT EXISTS public.appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id uuid REFERENCES public.pets(id) ON DELETE CASCADE,
  service_id uuid REFERENCES public.services(id),
  staff_id uuid REFERENCES public.profiles(id),
  scheduled_at timestamptz NOT NULL,
  status text DEFAULT 'scheduled',
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security and policies

-- Profiles policies: owner can manage own profile; staff can read
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles: select own or staff" ON public.profiles
  FOR SELECT
  USING (
    auth.uid() = id
    OR EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff'
    )
  );

CREATE POLICY "Profiles: insert own" ON public.profiles
  FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Profiles: update own" ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Profiles: delete staff only" ON public.profiles
  FOR DELETE
  USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff')
  );

-- Pets policies: owner can manage, staff can read/manage
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Pets: select owner or staff" ON public.pets
  FOR SELECT
  USING (
    owner_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff'
    )
  );

CREATE POLICY "Pets: insert owner only" ON public.pets
  FOR INSERT
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Pets: update owner or staff" ON public.pets
  FOR UPDATE
  USING (
    owner_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff'
    )
  )
  WITH CHECK (
    owner_id = auth.uid() OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff')
  );

CREATE POLICY "Pets: delete owner or staff" ON public.pets
  FOR DELETE
  USING (
    owner_id = auth.uid() OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff')
  );

-- Services policies: public can read, only staff can create/update/delete
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Services: select public" ON public.services
  FOR SELECT
  USING (true);

CREATE POLICY "Services: manage staff only" ON public.services
  FOR ALL
  USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff')
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff')
  );

-- Appointments policies: owner (pet owner) or staff can manage
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Appointments: select owner or staff" ON public.appointments
  FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM public.pets pet WHERE pet.id = pet_id AND pet.owner_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff')
  );

CREATE POLICY "Appointments: insert owner or staff" ON public.appointments
  FOR INSERT
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.pets pet WHERE pet.id = pet_id AND pet.owner_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff')
  );

CREATE POLICY "Appointments: update owner or staff" ON public.appointments
  FOR UPDATE
  USING (
    EXISTS (SELECT 1 FROM public.pets pet WHERE pet.id = pet_id AND pet.owner_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff')
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.pets pet WHERE pet.id = pet_id AND pet.owner_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff')
  );

CREATE POLICY "Appointments: delete owner or staff" ON public.appointments
  FOR DELETE
  USING (
    EXISTS (SELECT 1 FROM public.pets pet WHERE pet.id = pet_id AND pet.owner_id = auth.uid())
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'staff')
  );

-- Trigger to keep updated_at current
CREATE OR REPLACE FUNCTION public.trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attach trigger to tables
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'set_timestamp_profiles') THEN
    CREATE TRIGGER set_timestamp_profiles
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.trigger_set_timestamp();
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'set_timestamp_pets') THEN
    CREATE TRIGGER set_timestamp_pets
    BEFORE UPDATE ON public.pets
    FOR EACH ROW EXECUTE FUNCTION public.trigger_set_timestamp();
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'set_timestamp_services') THEN
    CREATE TRIGGER set_timestamp_services
    BEFORE UPDATE ON public.services
    FOR EACH ROW EXECUTE FUNCTION public.trigger_set_timestamp();
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'set_timestamp_appointments') THEN
    CREATE TRIGGER set_timestamp_appointments
    BEFORE UPDATE ON public.appointments
    FOR EACH ROW EXECUTE FUNCTION public.trigger_set_timestamp();
  END IF;
END;
$$;

-- End of migration
