-- ============================================================================
-- Roc Visioncom Costa Rica Fondos — Esquema SQL para Supabase
-- Ejecutar este script una vez en el SQL Editor de su proyecto Supabase.
-- Cumplimiento: Ley N° 8968 (Costa Rica) y RGPD.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Tabla de simulaciones registradas
CREATE TABLE IF NOT EXISTS public.simulations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  currency TEXT NOT NULL CHECK (currency IN ('USD', 'CRC')),
  financing_type TEXT NOT NULL CHECK (financing_type IN ('personal', 'business', 'project')),
  amount NUMERIC(15, 2) NOT NULL,
  months INTEGER NOT NULL CHECK (months >= 12 AND months <= 120),
  annual_rate NUMERIC(5, 4) NOT NULL DEFAULT 0.0200,
  monthly_payment NUMERIC(15, 2) NOT NULL,
  total_cost NUMERIC(15, 2) NOT NULL,
  total_interest NUMERIC(15, 2) NOT NULL,
  application_fee NUMERIC(15, 2) NOT NULL,
  campaign_code TEXT DEFAULT 'FIN_DE_ANO_2PCT',
  client_ip TEXT
);

-- 2. Tabla principal de solicitudes de financiamiento
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status TEXT NOT NULL DEFAULT 'recibida' CHECK (status IN ('recibida', 'en_revision', 'info_adicional', 'cerrada')),
  
  -- Datos personales y ubicación (Costa Rica)
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  identification_number TEXT,
  province TEXT NOT NULL,
  canton TEXT,
  occupation TEXT NOT NULL,
  
  -- Detalles financieros del solicitante
  purpose TEXT NOT NULL,
  monthly_income NUMERIC(15, 2) NOT NULL,
  income_currency TEXT NOT NULL DEFAULT 'USD' CHECK (income_currency IN ('USD', 'CRC')),
  description TEXT NOT NULL,
  
  -- Parámetros de simulación vinculados
  financing_type TEXT NOT NULL,
  currency TEXT NOT NULL CHECK (currency IN ('USD', 'CRC')),
  requested_amount NUMERIC(15, 2) NOT NULL,
  duration_months INTEGER NOT NULL,
  annual_rate TEXT NOT NULL DEFAULT '2.00%',
  estimated_payment NUMERIC(15, 2) NOT NULL,
  estimated_total NUMERIC(15, 2) NOT NULL,
  application_fee NUMERIC(15, 2) NOT NULL,
  
  -- Cumplimiento RGPD y Ley 8968
  privacy_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  terms_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  rgpd_consent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  terms_version TEXT NOT NULL DEFAULT '2026-12-CR',
  campaign TEXT NOT NULL DEFAULT 'Black Friday / Fin de Año 2%',
  
  -- Trazabilidad de correo Resend
  email_admin_sent BOOLEAN NOT NULL DEFAULT FALSE,
  email_client_ack_sent BOOLEAN NOT NULL DEFAULT FALSE
);

-- 3. Tabla de mensajes de contacto directo
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  privacy_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'nuevo',
  email_admin_sent BOOLEAN NOT NULL DEFAULT FALSE,
  email_client_ack_sent BOOLEAN NOT NULL DEFAULT FALSE
);

-- Índices para consultas rápidas
CREATE INDEX IF NOT EXISTS idx_applications_email ON public.applications (email);
CREATE INDEX IF NOT EXISTS idx_applications_ref ON public.applications (reference_code);
CREATE INDEX IF NOT EXISTS idx_applications_created ON public.applications (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_created ON public.contact_messages (created_at DESC);

-- ============================================================================
-- Seguridad Row Level Security (RLS)
-- La clave secreta del servidor (service/secret key) omite RLS de forma segura.
-- Se bloquea lectura pública anónima para proteger datos personales (Ley 8968 / RGPD).
-- ============================================================================
ALTER TABLE public.simulations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Permitir inserción anónima controlada si se usa publishable key, pero nunca lectura pública
DROP POLICY IF EXISTS "No public read on applications" ON public.applications;
CREATE POLICY "No public read on applications" ON public.applications
  FOR SELECT TO anon USING (false);

DROP POLICY IF EXISTS "No public read on contact_messages" ON public.contact_messages;
CREATE POLICY "No public read on contact_messages" ON public.contact_messages
  FOR SELECT TO anon USING (false);

DROP POLICY IF EXISTS "No public read on simulations" ON public.simulations;
CREATE POLICY "No public read on simulations" ON public.simulations
  FOR SELECT TO anon USING (false);

