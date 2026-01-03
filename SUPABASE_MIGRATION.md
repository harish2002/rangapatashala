# Supabase Migration Guide

## Overview
This guide explains how to migrate your Rangapatashala application from a local API to Supabase.

## Prerequisites
1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from the Supabase dashboard

## Setup Steps

### 1. Environment Configuration
Update the environment files with your Supabase credentials:

**src/environments/environment.ts:**
```typescript
export const environment = {
  production: false,
  supabaseUrl: 'YOUR_SUPABASE_PROJECT_URL',
  supabaseAnonKey: 'YOUR_SUPABASE_ANON_KEY'
};
```

**src/environments/environment.prod.ts:**
```typescript
export const environment = {
  production: true,
  supabaseUrl: 'YOUR_PRODUCTION_SUPABASE_URL',
  supabaseAnonKey: 'YOUR_PRODUCTION_SUPABASE_ANON_KEY'
};
```

### 2. Database Setup
1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Run the SQL commands from `supabase-schema.sql` to create the tables

### 3. Row Level Security (RLS)
The schema includes RLS policies:
- **Courses**: Read access for all, full access for authenticated users
- **Forms**: Insert access for all (form submissions), read access for authenticated users only

### 4. Updated Services

#### FormService
- Now uses Supabase client instead of HTTP client
- Handles form submissions to the `forms` table
- Maps database column names (snake_case) to frontend interface (camelCase)

#### CoursesService
- Migrated to use Supabase for CRUD operations
- Includes proper error handling
- Maps database fields to frontend interface

### 5. Database Schema

#### Courses Table
```sql
- id (UUID, Primary Key)
- name (VARCHAR)
- description (TEXT)
- teacher (VARCHAR)
- cost (VARCHAR)
- no_of_enrolled (INTEGER)
- features (JSONB)
- batch_size (INTEGER)
- image_url (TEXT)
- ratings (DECIMAL)
- duration (VARCHAR)
- land_page (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### Forms Table
```sql
- id (UUID, Primary Key)
- form_type (VARCHAR) - 'demo' or 'enrollment'
- personal_info (JSONB)
- course_selection (JSONB)
- demo_preferences (JSONB)
- enrollment_details (JSONB)
- schedule_preferences (JSONB)
- additional_info (JSONB)
- consent (JSONB)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## Migration Checklist

- [x] Install @supabase/supabase-js package
- [x] Create Supabase client configuration
- [x] Create environment files for Supabase credentials
- [x] Migrate FormService to use Supabase
- [x] Migrate CoursesService to use Supabase
- [x] Create database schema file
- [ ] Update environment files with actual Supabase credentials
- [ ] Run database schema in Supabase SQL editor
- [ ] Test form submissions
- [ ] Test course operations
- [ ] Deploy and test in production

## Key Changes

### API Endpoints → Supabase Operations
- `POST /api/forms` → `supabase.from('forms').insert()`
- `GET /api/forms` → `supabase.from('forms').select()`
- `GET /api/forms/:id` → `supabase.from('forms').select().eq('id', id)`
- `GET /api/courses` → `supabase.from('courses').select()`
- `POST /api/courses` → `supabase.from('courses').insert()`
- `PATCH /api/courses/:id` → `supabase.from('courses').update().eq('id', id)`
- `DELETE /api/courses/:id` → `supabase.from('courses').delete().eq('id', id)`

### Error Handling
- HTTP error responses → Supabase error objects
- Status codes → Error messages from Supabase

### Data Mapping
- Database uses snake_case (e.g., `no_of_enrolled`)
- Frontend uses camelCase (e.g., `noOfEnrolled`)
- Services handle the mapping automatically

## Benefits of Supabase Migration

1. **Serverless**: No need to maintain a backend server
2. **Real-time**: Built-in real-time subscriptions
3. **Authentication**: Built-in user authentication
4. **Security**: Row Level Security policies
5. **Scalability**: Automatic scaling
6. **Dashboard**: Easy database management
7. **APIs**: Auto-generated REST and GraphQL APIs

## Next Steps

After migration, you can:
1. Add real-time subscriptions for live data updates
2. Implement user authentication
3. Add file storage for course images
4. Set up database backups
5. Monitor performance with Supabase analytics
