-- AI Interview Platform Database Schema
-- This file contains the complete database schema for Supabase

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (synced with Supabase Auth)
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  full_name VARCHAR,
  has_access BOOLEAN DEFAULT false, -- Manual approval required
  access_requested_at TIMESTAMP WITH TIME ZONE,
  access_approved_at TIMESTAMP WITH TIME ZONE,
  access_approved_by VARCHAR,
  contact_phone VARCHAR DEFAULT '9842559539', -- Contact for access
  has_interview BOOLEAN DEFAULT false,
  interview_attempts_used INTEGER DEFAULT 0,
  max_attempts INTEGER DEFAULT 3,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User access requests table
CREATE TABLE user_access_requests (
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

-- Interview sessions table
CREATE TABLE interview_sessions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  session_data JSONB, -- All extracted variables
  elevenlabs_session_id VARCHAR,
  transcript TEXT,
  feedback_data JSONB,
  status VARCHAR DEFAULT 'created', -- created, processing, active, completed, failed
  interview_duration INTEGER, -- seconds
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Session analytics table
CREATE TABLE session_analytics (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  session_id UUID REFERENCES interview_sessions(id) ON DELETE CASCADE,
  event_type VARCHAR NOT NULL, -- upload, extraction, interview_start, interview_end
  event_data JSONB,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_has_access ON users(has_access);
CREATE INDEX idx_user_access_requests_status ON user_access_requests(status);
CREATE INDEX idx_user_access_requests_user_id ON user_access_requests(user_id);
CREATE INDEX idx_interview_sessions_user_id ON interview_sessions(user_id);
CREATE INDEX idx_interview_sessions_status ON interview_sessions(status);
CREATE INDEX idx_session_analytics_session_id ON session_analytics(session_id);
CREATE INDEX idx_session_analytics_event_type ON session_analytics(event_type);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for users table
CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_access_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE interview_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_analytics ENABLE ROW LEVEL SECURITY;

-- Users can only see their own data
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid() = id);

-- Allow users to insert their own profile (for signup)
CREATE POLICY "Users can insert own profile" ON users
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Access requests policies
CREATE POLICY "Users can view own access requests" ON user_access_requests
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own access requests" ON user_access_requests
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Interview sessions policies
CREATE POLICY "Users can view own sessions" ON interview_sessions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own sessions" ON interview_sessions
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sessions" ON interview_sessions
    FOR UPDATE USING (auth.uid() = user_id);

-- Analytics policies
CREATE POLICY "Users can view own analytics" ON session_analytics
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM interview_sessions 
            WHERE interview_sessions.id = session_analytics.session_id 
            AND interview_sessions.user_id = auth.uid()
        )
    );

CREATE POLICY "Service can insert analytics" ON session_analytics
    FOR INSERT WITH CHECK (true);

-- Function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, has_access, access_requested_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    false,
    NOW()
  );
  
  -- Also create an access request
  INSERT INTO public.user_access_requests (user_id, email, full_name, request_reason)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'New user signup - requesting access to AI Interview Platform'
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Note: Sample data removed to avoid foreign key constraint errors
-- User profiles will be created automatically when users sign up through the application
-- The trigger function will handle creating entries in both users and user_access_requests tables

-- Insert sample interview session (commented out - requires real user)
-- Uncomment and update user_id after creating real users through the application
/*
INSERT INTO interview_sessions (id, user_id, session_data, status, interview_duration, feedback_data) VALUES
('660e8400-e29b-41d4-a716-446655440000', 'REPLACE_WITH_REAL_USER_ID', 
'{
  "candidate_name": "Demo User",
  "years_experience": 5,
  "primary_skills": "JavaScript, React, Node.js, Python, SQL",
  "resume_summary": "Experienced full-stack developer with 5 years in web development",
  "target_role": "Senior Software Engineer",
  "jd_requirements": "React, Node.js, TypeScript, AWS, Microservices",
  "company_culture": "Innovation-focused, collaborative, remote-friendly",
  "role_responsibilities": "Lead development, mentor juniors, architect solutions",
  "question_count": 5,
  "difficulty_level": "senior",
  "focus_areas": "React architecture, system design, leadership"
}', 
'completed', 
1800,
'{
  "overall_assessment": "Strong technical performance with excellent problem-solving approach. Communication could be more structured.",
  "overall_score": 8.5,
  "category_scores": {
    "technical_skills": 9,
    "communication": 7,
    "problem_solving": 9,
    "cultural_fit": 8
  },
  "strengths": [
    "Demonstrated deep understanding of React architecture",
    "Provided multiple solution approaches with clear trade-offs",
    "Asked clarifying questions before diving into solutions",
    "Showed strong system design thinking"
  ],
  "improvement_areas": [
    "Structure responses using frameworks like STAR method",
    "Provide more context when explaining technical concepts",
    "Practice explaining complex ideas in simpler terms"
  ],
  "interview_tips": [
    "Start with a brief outline of your approach before coding",
    "Think out loud to show your problem-solving process",
    "Use concrete examples to illustrate abstract concepts",
    "Practice behavioral questions with specific examples"
  ],
  "career_advice": "Focus on developing your communication skills to match your strong technical abilities. Consider taking on mentoring roles."
}'
);

-- Insert sample analytics (commented out - requires real session)
INSERT INTO session_analytics (session_id, event_type, event_data) VALUES
('660e8400-e29b-41d4-a716-446655440000', 'upload', '{"resume_pages": 2, "jd_pages": 1}'),
('660e8400-e29b-41d4-a716-446655440000', 'interview_start', '{"elevenlabs_conversation_id": "conv_123"}'),
('660e8400-e29b-41d4-a716-446655440000', 'interview_complete', '{"transcript_length": 2500, "duration": 1800}');
*/
