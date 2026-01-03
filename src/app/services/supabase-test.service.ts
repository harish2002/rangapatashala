import { Injectable } from '@angular/core';
import { supabase, TABLES } from '../lib/supabase';
import { Observable, from } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SupabaseTestService {
  
  // Test connection by getting courses count
  testConnection(): Observable<{ success: boolean; message: string; count?: number }> {
    return from(
      supabase
        .from(TABLES.COURSES)
        .select('*', { count: 'exact' })
        .limit(1)
    ).pipe(
      map(({ data, error, count }) => {
        if (error) {
          return {
            success: false,
            message: `Connection failed: ${error.message}`
          };
        }
        return {
          success: true,
          message: 'Successfully connected to Supabase!',
          count: count || 0
        };
      })
    );
  }

  // Test simple query
  testSimpleQuery(): Observable<{ success: boolean; message: string; data?: any }> {
    return from(
      supabase
        .from(TABLES.COURSES)
        .select('title, description')
        .limit(1)
    ).pipe(
      map(({ data, error }) => {
        if (error) {
          return {
            success: false,
            message: `Query failed: ${error.message}`
          };
        }
        return {
          success: true,
          message: 'Query successful!',
          data: data
        };
      })
    );
  }
}
