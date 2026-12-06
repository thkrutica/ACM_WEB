-- ACM Delhi Technical Campus — Supabase Schema, RLS Policies, and Storage Setup
-- Run this in Supabase Dashboard -> SQL Editor -> New Query

-- 1. Tables
CREATE TABLE IF NOT EXISTS public.events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  date TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscribed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.papers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  month TEXT NOT NULL,
  file_url TEXT NOT NULL,
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.papers ENABLE ROW LEVEL SECURITY;

-- 3. Public access policies (visitors)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'events' AND policyname = 'Allow public read access on events'
  ) THEN
    CREATE POLICY "Allow public read access on events"
      ON public.events FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'subscribers' AND policyname = 'Allow public insert on subscribers'
  ) THEN
    CREATE POLICY "Allow public insert on subscribers"
      ON public.subscribers FOR INSERT
      TO anon, authenticated
      WITH CHECK (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'papers' AND policyname = 'Allow public read access on papers'
  ) THEN
    CREATE POLICY "Allow public read access on papers"
      ON public.papers FOR SELECT
      TO anon, authenticated
      USING (true);
  END IF;
END $$;

-- 4. Admin access policies (authenticated users)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'events' AND policyname = 'Allow admin write access on events'
  ) THEN
    CREATE POLICY "Allow admin write access on events"
      ON public.events FOR ALL
      TO authenticated
      USING (true)
      WITH CHECK (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'subscribers' AND policyname = 'Allow admin read access on subscribers'
  ) THEN
    CREATE POLICY "Allow admin read access on subscribers"
      ON public.subscribers FOR SELECT
      TO authenticated
      USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'papers' AND policyname = 'Allow admin write access on papers'
  ) THEN
    CREATE POLICY "Allow admin write access on papers"
      ON public.papers FOR ALL
      TO authenticated
      USING (true)
      WITH CHECK (true);
  END IF;
END $$;

-- 5. Storage bucket "papers" (public read, authenticated upload/update/delete)
INSERT INTO storage.buckets (id, name, public)
VALUES ('papers', 'papers', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Public read papers storage'
  ) THEN
    CREATE POLICY "Public read papers storage"
      ON storage.objects FOR SELECT
      TO anon, authenticated
      USING (bucket_id = 'papers');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Authenticated upload papers storage'
  ) THEN
    CREATE POLICY "Authenticated upload papers storage"
      ON storage.objects FOR INSERT
      TO authenticated
      WITH CHECK (bucket_id = 'papers');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Authenticated update papers storage'
  ) THEN
    CREATE POLICY "Authenticated update papers storage"
      ON storage.objects FOR UPDATE
      TO authenticated
      USING (bucket_id = 'papers')
      WITH CHECK (bucket_id = 'papers');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Authenticated delete papers storage'
  ) THEN
    CREATE POLICY "Authenticated delete papers storage"
      ON storage.objects FOR DELETE
      TO authenticated
      USING (bucket_id = 'papers');
  END IF;
END $$;
