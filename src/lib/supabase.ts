import { createClient } from '@supabase/supabase-js';

// ⚠️ CONFIGURA TUS CREDENCIALES DE SUPABASE AQUÍ
// Reemplaza estos valores con los de tu proyecto de Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos para la base de datos
export type AppointmentCategory =
  | 'medical'
  | 'social'
  | 'personal'
  | 'other';

export interface Appointment {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  category: AppointmentCategory;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm:ss
  location?: string;
  notes?: string;
  reminder: boolean;
  created_at: string;
}

/* Tipo para crear citas (incluye user_id) */
export type CreateAppointment = Omit<
  Appointment,
  'id' | 'created_at'
>;

/* =========================
   USER PROFILE
========================= */

export interface UserProfile {
  id: string;
  full_name?: string;
  phone?: string;
  created_at: string;
}

/* =========================
   AUTH SERVICE
========================= */

export const authService = {
  async signUp(email: string, password: string, fullName?: string) {
    const redirectUrl = `${window.location.origin}/`;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          full_name: fullName,
        },
      },
    });

    return { data, error };
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    return { data, error };
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  async getCurrentUser() {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    return { user, error };
  },

  async getSession() {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    return { session, error };
  },
};

/* =========================
   APPOINTMENTS SERVICE
========================= */

export const appointmentsService = {
  /* Get all appointments (RLS filters by user) */
  async getAll(userId?: string) {
    let query = supabase
      .from('appointments')
      .select('*')
      .order('date', { ascending: true });
    
    if (userId) {
      query = query.eq('user_id', userId);
    }

    const { data, error } = await query;
    return { data: data as Appointment[] | null, error };
  },

  /* Create appointment */
  async create(appointment: CreateAppointment) {
    const { data, error } = await supabase
      .from('appointments')
      .insert(appointment)
      .select()
      .single();

    return { data: data as Appointment | null, error };
  },

  /* Update appointment */
  async update(
    id: string,
    updates: Partial<CreateAppointment>
  ) {
    const { data, error } = await supabase
      .from('appointments')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    return { data: data as Appointment | null, error };
  },

  /* Delete appointment */
  async delete(id: string) {
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    return { error };
  },

  /* Get upcoming appointments */
  async getUpcoming(limit = 5) {
    const today = new Date().toISOString().split('T')[0];

    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .gte('date', today)
      .order('date', { ascending: true })
      .limit(limit);

    return { data: data as Appointment[] | null, error };
  },
};