export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      Courses_V2: {
        Row: {
          batch_size: number | null
          cost: string | null
          created_at: string | null
          description: string | null
          duration: string | null
          features: string | null
          id: string
          imageUrl: string | null
          land_page: boolean | null
          name: string
          no_of_enrolled: number | null
          ratings: number | null
          teacher: string | null
        }
        Insert: {
          batch_size?: number | null
          cost?: string | null
          created_at?: string | null
          description?: string | null
          duration?: string | null
          features?: string | null
          id?: string
          imageUrl?: string | null
          land_page?: boolean | null
          name: string
          no_of_enrolled?: number | null
          ratings?: number | null
          teacher?: string | null
        }
        Update: {
          batch_size?: number | null
          cost?: string | null
          created_at?: string | null
          description?: string | null
          duration?: string | null
          features?: string | null
          id?: string
          imageUrl?: string | null
          land_page?: boolean | null
          name?: string
          no_of_enrolled?: number | null
          ratings?: number | null
          teacher?: string | null
        }
      }
      Forms_V2: {
        Row: {
          additionalInfo: Json | null
          consent: Json | null
          courseSelection: Json | null
          created_at: string
          demoPreferences: Json | null
          enrollmentDetails: Json | null
          formType: Json | null
          id: string
          personalInfo: Json | null
          schedulePreferences: Json | null
          updatedAt: string | null
        }
        Insert: {
          additionalInfo?: Json | null
          consent?: Json | null
          courseSelection?: Json | null
          created_at?: string
          demoPreferences?: Json | null
          enrollmentDetails?: Json | null
          formType?: Json | null
          id?: string
          personalInfo?: Json | null
          schedulePreferences?: Json | null
          updatedAt?: string | null
        }
        Update: {
          additionalInfo?: Json | null
          consent?: Json | null
          courseSelection?: Json | null
          created_at?: string
          demoPreferences?: Json | null
          enrollmentDetails?: Json | null
          formType?: Json | null
          id?: string
          personalInfo?: Json | null
          schedulePreferences?: Json | null
          updatedAt?: string | null
        }
      }
    }
  }
}

// Type helpers for easier usage
export type Course = Database['public']['Tables']['Courses_V2']['Row']
export type CourseInsert = Database['public']['Tables']['Courses_V2']['Insert']
export type CourseUpdate = Database['public']['Tables']['Courses_V2']['Update']

export type Form = Database['public']['Tables']['Forms_V2']['Row']
export type FormInsert = Database['public']['Tables']['Forms_V2']['Insert']
export type FormUpdate = Database['public']['Tables']['Forms_V2']['Update']
