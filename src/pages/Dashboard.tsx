import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Plus, Clock, CalendarDays, AlertCircle, Inbox } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { AppointmentCard } from '@/components/AppointmentCard';
import { useAuth } from '@/contexts/AuthContext';
import { appointmentsService, type Appointment } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      loadAppointments();
    }
  }, [user]);

  const loadAppointments = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const { data, error } = await appointmentsService.getAll(user.id);
      if (error) {
        console.error('Error loading appointments:', error);
        toast({
          title: "Error",
          description: "No se pudieron cargar las citas. Comprueba tu conexión.",
          variant: "destructive",
        });
      } else {
        setAppointments(data || []);
      }
    } catch (err) {
      console.error('Error:', err);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('¿Seguro que quieres eliminar esta cita?');
    if (!confirmed) return;

    try {
      const { error } = await appointmentsService.delete(id);
      if (error) {
        toast({
          title: "Error",
          description: "No se pudo eliminar la cita.",
          variant: "destructive",
        });
      } else {
        setAppointments(appointments.filter(a => a.id !== id));
        toast({
          title: "Cita eliminada",
          description: "La cita se ha eliminado correctamente.",
        });
      }
    } catch (err) {
      console.error('Error deleting appointment:', err);
    }
  };

  const today = format(new Date(), 'yyyy-MM-dd');
  const todayAppointments = appointments.filter(a => a.date === today);
  const upcomingAppointments = appointments
    .filter(a => a.date >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const pastAppointments = appointments
    .filter(a => a.date < today)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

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

      <main className="container py-6 sm:py-8 px-4">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 animate-fade-in">
            Mis Citas
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground animate-fade-in">
            Hoy es {format(new Date(), "EEEE, d 'de' MMMM", { locale: es })}
          </p>
        </div>

        {/* Quick actions */}
        <div className="mb-6 sm:mb-8 animate-slide-up">
          <Link to="/nueva-cita">
            <Button variant="accessible" className="gap-2 sm:gap-3 w-full sm:w-auto">
              <Plus className="h-5 w-5 sm:h-6 sm:w-6" />
              Añadir nueva cita
            </Button>
          </Link>
        </div>

        {/* Today's appointments */}
        {todayAppointments.length > 0 && (
          <section className="mb-10" aria-labelledby="today-title">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <Clock className="h-6 w-6 text-accent-foreground" />
              </div>
              <h2 id="today-title" className="text-2xl font-bold text-foreground">
                Citas de hoy
              </h2>
              <span className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">
                {todayAppointments.length}
              </span>
            </div>
            <div className="space-y-4">
              {todayAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </section>
        )}

        {/* Upcoming appointments */}
        <section className="mb-10" aria-labelledby="upcoming-title">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <CalendarDays className="h-6 w-6 text-primary-foreground" />
            </div>
            <h2 id="upcoming-title" className="text-2xl font-bold text-foreground">
              Próximas citas
            </h2>
            {upcomingAppointments.length > 0 && (
              <span className="rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">
                {upcomingAppointments.length}
              </span>
            )}
          </div>

          {loading ? (
            <Card className="animate-pulse-soft">
              <CardContent className="p-8 text-center">
                <div className="h-8 w-8 mx-auto animate-spin rounded-full border-4 border-primary border-t-transparent mb-4" />
                <p className="text-lg text-muted-foreground">Cargando citas...</p>
              </CardContent>
            </Card>
          ) : upcomingAppointments.length === 0 ? (
            <Card className="animate-fade-in">
              <CardContent className="p-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <Inbox className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No tienes citas pendientes
                </h3>
                <p className="text-base text-muted-foreground mb-6">
                  Añade tu primera cita para empezar a organizarte
                </p>
                <Link to="/nueva-cita">
                  <Button variant="accessible-outline" className="gap-2">
                    <Plus className="h-5 w-5" />
                    Añadir mi primera cita
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {upcomingAppointments.map((appointment, index) => (
                <div 
                  key={appointment.id}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <AppointmentCard
                    appointment={appointment}
                    onDelete={handleDelete}
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Past appointments */}
        {pastAppointments.length > 0 && (
          <section aria-labelledby="past-title">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Calendar className="h-6 w-6 text-muted-foreground" />
              </div>
              <h2 id="past-title" className="text-2xl font-bold text-muted-foreground">
                Citas pasadas
              </h2>
            </div>
            <div className="space-y-4">
              {pastAppointments.slice(0, 5).map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </section>
        )}

        {/* Configuration reminder 
        {appointments.length === 0 && !loading && (
          <Card className="mt-8 border-accent/50 bg-accent/5 animate-fade-in">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Nota para el administrador
                  </h3>
                  <p className="text-base text-muted-foreground">
                    Recuerda configurar las credenciales de Supabase en el archivo{' '}
                    <code className="bg-muted px-2 py-1 rounded text-sm">src/lib/supabase.ts</code>{' '}
                    y crear la tabla de citas en tu base de datos.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )} */}
      </main>
    </div>
  );
}
