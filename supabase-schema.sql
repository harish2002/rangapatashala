-- Supabase Database Schema for Rangapatashala
-- Run these SQL commands in your Supabase SQL editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    teacher VARCHAR(255),
    cost VARCHAR(100),
    no_of_enrolled INTEGER DEFAULT 0,
    features JSONB DEFAULT '[]'::jsonb,
    batch_size INTEGER,
    image_url TEXT,
    ratings DECIMAL(3,2) DEFAULT 0,
    duration VARCHAR(100),
    land_page BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Forms table
CREATE TABLE IF NOT EXISTS forms (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    form_type VARCHAR(50) NOT NULL CHECK (form_type IN ('demo', 'enrollment')),
    personal_info JSONB NOT NULL,
    course_selection JSONB NOT NULL,
    demo_preferences JSONB,
    enrollment_details JSONB,
    schedule_preferences JSONB,
    additional_info JSONB,
    consent JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Update trigger for updated_at columns
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply update triggers
CREATE TRIGGER update_courses_updated_at 
    BEFORE UPDATE ON courses 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_forms_updated_at 
    BEFORE UPDATE ON forms 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) policies
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE forms ENABLE ROW LEVEL SECURITY;

-- Allow read access to courses for all users
CREATE POLICY "Allow read access to courses" ON courses
    FOR SELECT USING (true);

-- Allow insert/update/delete on courses for authenticated users
CREATE POLICY "Allow full access to courses for authenticated users" ON courses
    FOR ALL USING (auth.role() = 'authenticated');

-- Allow insert on forms for all users (for form submissions)
CREATE POLICY "Allow form submissions" ON forms
    FOR INSERT WITH CHECK (true);

-- Allow read access to forms for authenticated users only
CREATE POLICY "Allow read access to forms for authenticated users" ON forms
    FOR SELECT USING (auth.role() = 'authenticated');

-- Sample data for courses (optional)
INSERT INTO courses (name, description, teacher, cost, no_of_enrolled, features, batch_size, image_url, ratings, duration, land_page) VALUES
('NEET Preparation', 'Comprehensive NEET preparation course covering Physics, Chemistry, and Biology', 'Dr. Priya Sharma', '₹25,000', 150, '["Live Classes", "Recorded Sessions", "Mock Tests", "Study Material"]', 20, '/course-images/neet.jpg', 4.8, '12 months', true),
('JEE Mains Preparation', 'Complete JEE Mains preparation with expert faculty', 'Prof. Rajesh Kumar', '₹30,000', 200, '["Live Classes", "Problem Solving Sessions", "Mock Tests", "Doubt Clearing"]', 25, '/course-images/jee.jpg', 4.9, '12 months', true),
('Class 10th Board Preparation', 'Complete board exam preparation for Class 10 students', 'Mrs. Sunita Devi', '₹15,000', 80, '["Subject-wise Classes", "Practice Tests", "Board Pattern Papers"]', 15, '/course-images/class10.jpg', 4.7, '8 months', true);
