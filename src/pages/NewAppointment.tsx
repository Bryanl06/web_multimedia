import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { AppointmentForm } from '@/components/AppointmentForm';
import { useAuth } from '@/contexts/AuthContext';
import { appointmentsService } from '@/lib/supabase';
import { type AppointmentCategory } from '@/lib/categories';

export default function NewAppointment() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  const handleSubmit = async (appointment: {
    title: string;
    description?: string;
    category: AppointmentCategory;
    date: string;
    time: string;
    location?: string;
    reminder: boolean;
  }) => {
    if (!user) return;
    
    setLoading(true);
    
    const { error } = await appointmentsService.create({
      ...appointment,
      user_id: user.id,
    });

    setLoading(false);

    if (error) {
      throw error;
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 mx-auto animate-spin rounded-full border-4 border-primary border-t-transparent mb-4" />
          <p className="text-lg text-muted-foreground">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-6 sm:py-8 px-4 max-w-2xl">
        <div className="mb-6 sm:mb-8 animate-fade-in">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Nueva Cita
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground">
            Rellena los datos de tu cita paso a paso
          </p>
        </div>

        <div className="animate-slide-up">
          <AppointmentForm onSubmit={handleSubmit} isLoading={loading} />
        </div>
      </main>
    </div>
  );
}
