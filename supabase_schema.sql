-- Supabase schema for PetFlow
-- Run these statements in the Supabase SQL editor (Dashboard → SQL) as a single migration.

-- Habilitar extensão pgcrypto para gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Função para atualizar a coluna 'updated_at' automaticamente
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Tabela `pet_shops`
-- Representa cada pet shop que usa o SaaS (multi-tenancy)
CREATE TABLE IF NOT EXISTS public.pet_shops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL -- O usuário que criou/é dono do pet shop
);

-- Adicionar índice para owner_id para otimizar buscas
CREATE INDEX IF NOT EXISTS idx_pet_shops_owner_id ON public.pet_shops (owner_id);

-- Trigger para atualizar 'updated_at' em pet_shops
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_pet_shops_updated_at') THEN
    CREATE TRIGGER update_pet_shops_updated_at BEFORE UPDATE ON public.pet_shops FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
  END IF;
END $$;


-- 2. Tabela `profiles`
-- Armazena informações adicionais sobre os usuários e sua função/pet_shop
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  address TEXT,
  role TEXT NOT NULL DEFAULT 'client', -- 'client', 'admin', 'employee', 'receptionist', 'veterinarian', 'bather', 'groomer'
  pet_shop_id UUID REFERENCES public.pet_shops(id) ON DELETE SET NULL, -- NULL para clientes que ainda não se associaram ou para o owner_id inicial
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL,

  -- Restrição para garantir que a role seja uma das permitidas
  CONSTRAINT valid_role CHECK (role IN ('client', 'admin', 'employee', 'receptionist', 'veterinarian', 'bather', 'groomer'))
);

-- Adicionar índices para pet_shop_id e role para otimizar buscas
CREATE INDEX IF NOT EXISTS idx_profiles_pet_shop_id ON public.profiles (pet_shop_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles (role);

-- Trigger para atualizar 'updated_at' em profiles
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_profiles_updated_at') THEN
    CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
  END IF;
END $$;


-- 3. Tabela `pets`
CREATE TABLE IF NOT EXISTS public.pets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  species TEXT NOT NULL, -- Ex: 'dog', 'cat', 'bird'
  breed TEXT,
  sex TEXT, -- Ex: 'male', 'female'
  birth_date DATE,
  weight NUMERIC,
  microchip TEXT UNIQUE, -- Pode ser nulo, mas se existir, deve ser único
  coat TEXT, -- Ex: 'short', 'long', 'curly'
  color TEXT,
  is_neutered BOOLEAN DEFAULT FALSE,
  allergies TEXT[], -- Array de textos
  medications TEXT[], -- Array de textos
  diseases TEXT[], -- Array de textos
  observations TEXT,
  client_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL, -- O tutor do pet
  pet_shop_id UUID REFERENCES public.pet_shops(id) ON DELETE CASCADE NOT NULL,
  current_status TEXT DEFAULT 'aguardando' NOT NULL, -- Ex: 'aguardando', 'coletado', 'em_banho', 'finalizado'
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Adicionar índices para client_id, pet_shop_id e current_status
CREATE INDEX IF NOT EXISTS idx_pets_client_id ON public.pets (client_id);
CREATE INDEX IF NOT EXISTS idx_pets_pet_shop_id ON public.pets (pet_shop_id);
CREATE INDEX IF NOT EXISTS idx_pets_current_status ON public.pets (current_status);

-- Trigger para atualizar 'updated_at' em pets
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_pets_updated_at') THEN
    CREATE TRIGGER update_pets_updated_at BEFORE UPDATE ON public.pets FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
  END IF;
END $$;


-- 4. Tabela `service_history`
CREATE TABLE IF NOT EXISTS public.service_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id UUID REFERENCES public.pets(id) ON DELETE CASCADE NOT NULL,
  service_type TEXT NOT NULL, -- Ex: 'Banho', 'Tosa', 'Consulta', 'Vacina'
  service_date TIMESTAMPTZ DEFAULT now() NOT NULL,
  notes TEXT,
  employee_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL, -- O funcionário que realizou o serviço (pode ser nulo)
  pet_shop_id UUID REFERENCES public.pet_shops(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Adicionar índices para pet_id, employee_id e pet_shop_id
CREATE INDEX IF NOT EXISTS idx_service_history_pet_id ON public.service_history (pet_id);
CREATE INDEX IF NOT EXISTS idx_service_history_employee_id ON public.service_history (employee_id);
CREATE INDEX IF NOT EXISTS idx_service_history_pet_shop_id ON public.service_history (pet_shop_id);

-- Trigger para atualizar 'updated_at' em service_history
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_service_history_updated_at') THEN
    CREATE TRIGGER update_service_history_updated_at BEFORE UPDATE ON public.service_history FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
  END IF;
END $$;


-- Habilitar Row Level Security para todas as tabelas
ALTER TABLE public.pet_shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_history ENABLE ROW LEVEL SECURITY;


-- Políticas de RLS para `pet_shops`
DROP POLICY IF EXISTS "Allow authenticated users to view their associated pet shop." ON public.pet_shops;
CREATE POLICY "Allow authenticated users to view their associated pet shop."
ON public.pet_shops FOR SELECT
USING (
  (auth.uid() = owner_id) OR
  (EXISTS (SELECT 1 FROM public.profiles WHERE public.profiles.id = auth.uid() AND public.profiles.pet_shop_id = public.pet_shops.id))
);

DROP POLICY IF EXISTS "Allow owner to create their own pet shop." ON public.pet_shops;
CREATE POLICY "Allow owner to create their own pet shop."
ON public.pet_shops FOR INSERT
WITH CHECK (auth.uid() = owner_id);

DROP POLICY IF EXISTS "Allow owner to update their own pet shop." ON public.pet_shops;
CREATE POLICY "Allow owner to update their own pet shop."
ON public.pet_shops FOR UPDATE
USING (auth.uid() = owner_id);

DROP POLICY IF EXISTS "Allow owner to delete their own pet shop." ON public.pet_shops;
CREATE POLICY "Allow owner to delete their own pet shop."
ON public.pet_shops FOR DELETE
USING (auth.uid() = owner_id);


-- Políticas de RLS para `profiles`
DROP POLICY IF EXISTS "Allow users to view their own profile." ON public.profiles;
CREATE POLICY "Allow users to view their own profile."
ON public.profiles FOR SELECT
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Allow staff to view profiles within their pet shop." ON public.profiles;
CREATE POLICY "Allow staff to view profiles within their pet shop."
ON public.profiles FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_staff
    WHERE p_staff.id = auth.uid()
    AND p_staff.pet_shop_id IS NOT NULL -- Staff must belong to a pet shop
    AND p_staff.pet_shop_id = public.profiles.pet_shop_id
    AND p_staff.role IN ('admin', 'employee', 'receptionist', 'veterinarian', 'bather', 'groomer')
  )
);

DROP POLICY IF EXISTS "Allow user to create their own profile on signup." ON public.profiles;
CREATE POLICY "Allow user to create their own profile on signup."
ON public.profiles FOR INSERT
WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Allow admin/receptionist to create profiles for their pet shop." ON public.profiles;
CREATE POLICY "Allow admin/receptionist to create profiles for their pet shop."
ON public.profiles FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_staff
    WHERE p_staff.id = auth.uid()
    AND p_staff.pet_shop_id IS NOT NULL
    AND p_staff.pet_shop_id = public.profiles.pet_shop_id
    AND p_staff.role IN ('admin', 'receptionist')
  )
);

DROP POLICY IF EXISTS "Allow user to update their own profile." ON public.profiles;
CREATE POLICY "Allow user to update their own profile."
ON public.profiles FOR UPDATE
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Allow admin to update profiles within their pet shop." ON public.profiles;
CREATE POLICY "Allow admin to update profiles within their pet shop."
ON public.profiles FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_admin
    WHERE p_admin.id = auth.uid()
    AND p_admin.pet_shop_id IS NOT NULL
    AND p_admin.pet_shop_id = public.profiles.pet_shop_id
    AND p_admin.role = 'admin'
  )
);

DROP POLICY IF EXISTS "Allow admin to delete profiles within their pet shop." ON public.profiles;
CREATE POLICY "Allow admin to delete profiles within their pet shop."
ON public.profiles FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_admin
    WHERE p_admin.id = auth.uid()
    AND p_admin.pet_shop_id IS NOT NULL
    AND p_admin.pet_shop_id = public.profiles.pet_shop_id
    AND p_admin.role = 'admin'
  )
);


-- Políticas de RLS para `pets`
DROP POLICY IF EXISTS "Allow clients to view their own pets." ON public.pets;
CREATE POLICY "Allow clients to view their own pets."
ON public.pets FOR SELECT
USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE public.profiles.id = auth.uid() AND public.profiles.id = public.pets.client_id)
);

DROP POLICY IF EXISTS "Allow staff to view pets within their pet shop." ON public.pets;
CREATE POLICY "Allow staff to view pets within their pet shop."
ON public.pets FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_staff
    WHERE p_staff.id = auth.uid()
    AND p_staff.pet_shop_id IS NOT NULL
    AND p_staff.pet_shop_id = public.pets.pet_shop_id
    AND p_staff.role IN ('admin', 'employee', 'receptionist', 'veterinarian', 'bather', 'groomer')
  )
);

DROP POLICY IF EXISTS "Allow admin/receptionist to create pets for their pet shop." ON public.pets;
CREATE POLICY "Allow admin/receptionist to create pets for their pet shop."
ON public.pets FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_staff
    WHERE p_staff.id = auth.uid()
    AND p_staff.pet_shop_id IS NOT NULL
    AND p_staff.pet_shop_id = public.pets.pet_shop_id
    AND p_staff.role IN ('admin', 'receptionist')
  )
);

DROP POLICY IF EXISTS "Allow staff to update pets within their pet shop." ON public.pets;
CREATE POLICY "Allow staff to update pets within their pet shop."
ON public.pets FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_staff
    WHERE p_staff.id = auth.uid()
    AND p_staff.pet_shop_id IS NOT NULL
    AND p_staff.pet_shop_id = public.pets.pet_shop_id
    AND p_staff.role IN ('admin', 'receptionist', 'employee', 'veterinarian', 'bather', 'groomer')
  )
);

DROP POLICY IF EXISTS "Allow admin to delete pets within their pet shop." ON public.pets;
CREATE POLICY "Allow admin to delete pets within their pet shop."
ON public.pets FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_admin
    WHERE p_admin.id = auth.uid()
    AND p_admin.pet_shop_id IS NOT NULL
    AND p_admin.pet_shop_id = public.pets.pet_shop_id
    AND p_admin.role = 'admin'
  )
);


-- Políticas de RLS para `service_history`
DROP POLICY IF EXISTS "Allow clients to view service history for their pets." ON public.service_history;
CREATE POLICY "Allow clients to view service history for their pets."
ON public.service_history FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.pets AS p
    WHERE p.id = public.service_history.pet_id
    AND EXISTS (SELECT 1 FROM public.profiles WHERE public.profiles.id = auth.uid() AND public.profiles.id = p.client_id)
  )
);

DROP POLICY IF EXISTS "Allow staff to view service history within their pet shop." ON public.service_history;
CREATE POLICY "Allow staff to view service history within their pet shop."
ON public.service_history FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_staff
    WHERE p_staff.id = auth.uid()
    AND p_staff.pet_shop_id IS NOT NULL
    AND p_staff.pet_shop_id = public.service_history.pet_shop_id
    AND p_staff.role IN ('admin', 'employee', 'receptionist', 'veterinarian', 'bather', 'groomer')
  )
);

DROP POLICY IF EXISTS "Allow staff to create service history for their pet shop." ON public.service_history;
CREATE POLICY "Allow staff to create service history for their pet shop."
ON public.service_history FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_staff
    WHERE p_staff.id = auth.uid()
    AND p_staff.pet_shop_id IS NOT NULL
    AND p_staff.pet_shop_id = public.service_history.pet_shop_id
    AND p_staff.role IN ('admin', 'employee', 'receptionist', 'veterinarian', 'bather', 'groomer')
  )
);

DROP POLICY IF EXISTS "Allow staff to update service history within their pet shop." ON public.service_history;
CREATE POLICY "Allow staff to update service history within their pet shop."
ON public.service_history FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_staff
    WHERE p_staff.id = auth.uid()
    AND p_staff.pet_shop_id IS NOT NULL
    AND p_staff.pet_shop_id = public.service_history.pet_shop_id
    AND p_staff.role IN ('admin', 'employee', 'veterinarian', 'bather', 'groomer')
  )
);

DROP POLICY IF EXISTS "Allow admin to delete service history within their pet shop." ON public.service_history;
CREATE POLICY "Allow admin to delete service history within their pet shop."
ON public.service_history FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM public.profiles AS p_admin
    WHERE p_admin.id = auth.uid()
    AND p_admin.pet_shop_id IS NOT NULL
    AND p_admin.pet_shop_id = public.service_history.pet_shop_id
    AND p_admin.role = 'admin'
  )
);
