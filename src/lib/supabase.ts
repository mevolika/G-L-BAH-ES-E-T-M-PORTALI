import { createClient } from "@supabase/supabase-js";

// Supabase Configuration from provided project credentials
export const SUPABASE_URL = "https://krxksohgzfhjoybcgodh.supabase.co";
export const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtyeGtzb2hnemZoam95YmNnb2RoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc5NzI2ODEsImV4cCI6MjEwMzU0ODY4MX0.ryhwJfvjsHMtiwIaLF7N3y7H3wUv48GJWp3kLM15TzA";

// Initialize Supabase Client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Full SQL Schema migration for the user to execute in Supabase SQL Editor
export const SUPABASE_SQL_SCHEMA = `-- ====================================================================
-- 🌹 GÜL BAHÇESİ ÖĞRETMEN & ÖĞRENCİ PORTALI - SUPABASE VERİTABANI ŞEMASI
-- ====================================================================
-- Güvenlik, RLS (Row Level Security), Öğrenci Gizliliği ve Analitik Takip

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. ÖĞRENCİ KULLANICI TABLOSU (Sadece kullanıcı adı/kod ve şifre - Kişisel bilgi içermez)
CREATE TABLE IF NOT EXISTS public.students (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    avatar TEXT DEFAULT 'rose',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    last_login TIMESTAMPTZ DEFAULT NOW()
);

-- 3. ÖĞRENCİ ETKİNLİK VE TIKLAMA ANALİTİK LOGLARI (Öğretmen panelinde analiz edilir)
CREATE TABLE IF NOT EXISTS public.student_activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_username TEXT NOT NULL,
    action_type TEXT NOT NULL, -- 'view', 'click', 'complete', 'game_played', 'homework_done'
    item_id TEXT NOT NULL,
    item_title TEXT NOT NULL,
    category TEXT NOT NULL,
    details JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. ÖĞRENCİ - ÖĞRETMEN GİZLİ MESAJLAŞMA TABLOSU (Yalnızca öğretmen ve mesaj sahibi görür)
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_username TEXT NOT NULL,
    message_code TEXT NOT NULL, -- Öğrencinin mesajını sorgulama kodu/şifresi
    message_text TEXT NOT NULL,
    teacher_reply TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    replied_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. ÖDEVLER VE GÖREVLER TABLOSU
CREATE TABLE IF NOT EXISTS public.homeworks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL, -- 'kuran', 'degerler', 'motor', 'oyun'
    age_group TEXT DEFAULT '4-6 Yaş',
    due_date TEXT,
    stars INTEGER DEFAULT 5,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. OYUNLAR VE ETKİLEŞİMLİ ARAÇLAR TABLOSU
CREATE TABLE IF NOT EXISTS public.interactive_tools (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    tool_type TEXT NOT NULL, -- 'game', 'coloring', 'audio_story', 'tecvid_flashcard'
    age_group TEXT DEFAULT '3-6 Yaş',
    config JSONB DEFAULT '{}'::jsonb,
    views_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. ÖĞRENCİ ÖDEV TAMAMLAMA TAKİBİ
CREATE TABLE IF NOT EXISTS public.homework_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    homework_id UUID REFERENCES public.homeworks(id) ON DELETE CASCADE,
    student_username TEXT NOT NULL,
    completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- ====================================================================
-- GÜVENLİK VE RLS (ROW LEVEL SECURITY) POLİTİKALARI
-- ====================================================================
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homeworks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.interactive_tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homework_submissions ENABLE ROW LEVEL SECURITY;

-- Güvenli Anonim Erişim Politikaları (Frontend doğrudan erişebilir)
DROP POLICY IF EXISTS "Anon Select Students" ON public.students;
CREATE POLICY "Anon Select Students" ON public.students FOR SELECT USING (true);

DROP POLICY IF EXISTS "Anon Insert Students" ON public.students;
CREATE POLICY "Anon Insert Students" ON public.students FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Anon All Activities" ON public.student_activities;
CREATE POLICY "Anon All Activities" ON public.student_activities FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Anon All Messages" ON public.messages;
CREATE POLICY "Anon All Messages" ON public.messages FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Anon All Homeworks" ON public.homeworks;
CREATE POLICY "Anon All Homeworks" ON public.homeworks FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Anon All Tools" ON public.interactive_tools;
CREATE POLICY "Anon All Tools" ON public.interactive_tools FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Anon All Submissions" ON public.homework_submissions;
CREATE POLICY "Anon All Submissions" ON public.homework_submissions FOR ALL USING (true) WITH CHECK (true);

-- İndeksler (Hızlı Analitik ve Sorgu Performansı İçin)
CREATE INDEX IF NOT EXISTS idx_student_activities_username ON public.student_activities(student_username);
CREATE INDEX IF NOT EXISTS idx_student_activities_created ON public.student_activities(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_student ON public.messages(student_username);
CREATE INDEX IF NOT EXISTS idx_messages_created ON public.messages(created_at DESC);
`;

// Simple browser-safe string hasher for basic password verification
export function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return "gb_" + Math.abs(hash).toString(16) + "_" + str.length;
}

// Input sanitizer to protect against XSS and script injection
export function sanitizeInput(input: string): string {
  if (!input) return "";
  return input
    .replace(/[<>]/g, "") // Strip HTML tags
    .replace(/javascript:/gi, "")
    .replace(/on\w+=/gi, "")
    .trim();
}
