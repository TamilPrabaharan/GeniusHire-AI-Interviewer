-- Incremental Database Update Script
-- Run this instead of the full schema.sql on existing databases

-- Add missing columns to users table if they don't exist
DO $$ 
BEGIN
    -- Add has_access column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'has_access') THEN
        ALTER TABLE users ADD COLUMN has_access BOOLEAN DEFAULT false;
    END IF;
    
    -- Add access_requested_at column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'access_requested_at') THEN
        ALTER TABLE users ADD COLUMN access_requested_at TIMESTAMP WITH TIME ZONE;
    END IF;
    
    -- Add access_approved_at column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'access_approved_at') THEN
        ALTER TABLE users ADD COLUMN access_approved_at TIMESTAMP WITH TIME ZONE;
    END IF;
    
    -- Add access_approved_by column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'access_approved_by') THEN
        ALTER TABLE users ADD COLUMN access_approved_by VARCHAR;
    END IF;
    
    -- Add contact_phone column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'contact_phone') THEN
        ALTER TABLE users ADD COLUMN contact_phone VARCHAR DEFAULT '9842559539';
    END IF;
    
    -- Remove password_hash column if it exists (not needed with Supabase Auth)
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'password_hash') THEN
        ALTER TABLE users DROP COLUMN password_hash;
    END IF;
END $$;

-- Create user_access_requests table if it doesn't exist
CREATE TABLE IF NOT EXISTS user_access_requests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  email VARCHAR NOT NULL,
  full_name VARCHAR,
  request_reason TEXT,
  status VARCHAR DEFAULT 'pending', -- pending, approved, rejected
  requested_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  processed_at TIMESTAMP WITH TIME ZONE,
  processed_by VARCHAR,
  notes TEXT
);

-- Create missing indexes
CREATE INDEX IF NOT EXISTS idx_users_has_access ON users(has_access);
CREATE INDEX IF NOT EXISTS idx_user_access_requests_status ON user_access_requests(status);
CREATE INDEX IF NOT EXISTS idx_user_access_requests_user_id ON user_access_requests(user_id);

-- Enable RLS on new table
ALTER TABLE user_access_requests ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for user_access_requests if they don't exist
DO $$
BEGIN
    -- Check if policy exists before creating
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_access_requests' AND policyname = 'Users can view own access requests') THEN
        CREATE POLICY "Users can view own access requests" ON user_access_requests
            FOR SELECT USING (auth.uid() = user_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'user_access_requests' AND policyname = 'Users can create own access requests') THEN
        CREATE POLICY "Users can create own access requests" ON user_access_requests
            FOR INSERT WITH CHECK (auth.uid() = user_id);
    END IF;
    
    -- Add missing policy for users table
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'Users can insert own profile') THEN
        CREATE POLICY "Users can insert own profile" ON users
            FOR INSERT WITH CHECK (auth.uid() = id);
    END IF;
END $$;

-- Function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert into users table
  INSERT INTO public.users (id, email, full_name, has_access, access_requested_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    false,
    NOW()
  )
  ON CONFLICT (id) DO NOTHING;
  
  -- Also create an access request
  INSERT INTO public.user_access_requests (user_id, email, full_name, request_reason)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'New user signup - requesting access to AI Interview Platform'
  )
  ON CONFLICT (user_id) DO NOTHING;
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log the error but don't fail the auth process
    RAISE WARNING 'Error in handle_new_user: %', SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing trigger if it exists and recreate
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Trigger to create user profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Manual function to create missing user profiles (run this for existing users)
CREATE OR REPLACE FUNCTION public.create_missing_user_profiles()
RETURNS void AS $$
DECLARE
  auth_user RECORD;
BEGIN
  FOR auth_user IN 
    SELECT au.id, au.email, au.raw_user_meta_data
    FROM auth.users au
    LEFT JOIN public.users pu ON au.id = pu.id
    WHERE pu.id IS NULL
  LOOP
    INSERT INTO public.users (id, email, full_name, has_access, access_requested_at)
    VALUES (
      auth_user.id,
      auth_user.email,
      COALESCE(auth_user.raw_user_meta_data->>'full_name', ''),
      false,
      NOW()
    )
    ON CONFLICT (id) DO NOTHING;
    
    INSERT INTO public.user_access_requests (user_id, email, full_name, request_reason)
    VALUES (
      auth_user.id,
      auth_user.email,
      COALESCE(auth_user.raw_user_meta_data->>'full_name', ''),
      'Retroactive access request - existing user'
    )
    ON CONFLICT (user_id) DO NOTHING;
  END LOOP;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
