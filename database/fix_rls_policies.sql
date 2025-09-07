-- Fix RLS policies that are blocking user profile queries
-- Run this in Supabase SQL Editor

-- Drop existing policies that might be blocking queries
DROP POLICY IF EXISTS "Users can view own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update own profile" ON public.users;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.users;

-- Create more permissive policies for authenticated users
CREATE POLICY "Authenticated users can view own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Authenticated users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Authenticated users can insert own profile" ON public.users
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Also check if RLS is properly enabled
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Test query to verify RLS is working
-- This should return the current user's profile when run by an authenticated user
-- SELECT * FROM public.users WHERE id = auth.uid();
