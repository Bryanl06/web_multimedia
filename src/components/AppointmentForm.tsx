import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, FileText, Bell, ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { categoryConfig, type AppointmentCategory } from '@/lib/categories';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface AppointmentFormProps {
  onSubmit: (appointment: {
    title: string;
    description?: string;
    category: AppointmentCategory;
    date: string;
    time: string;
    location?: string;
    reminder: boolean;
  }) => Promise<void>;
  isLoading?: boolean;
}

export function AppointmentForm({ onSubmit, isLoading }: AppointmentFormProps) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'medical' as AppointmentCategory,
    date: '',
    time: '',
    location: '',
    reminder: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast({
        title: "Falta información",
        description: "Por favor, escribe un título para la cita.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.date) {
      toast({
        title: "Falta información",
        description: "Por favor, selecciona una fecha.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.time) {
      toast({
        title: "Falta información",
        description: "Por favor, selecciona una hora.",
        variant: "destructive",
      });
      return;
    }

    try {
      await onSubmit(formData);
      toast({
        title: "¡Cita guardada!",
        description: "Tu cita se ha añadido correctamente.",
      });
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo guardar la cita. Inténtalo de nuevo.",
        variant: "destructive",
      });
    }
  };

  const categories = Object.entries(categoryConfig) as [AppointmentCategory, typeof categoryConfig.medical][];

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Botón volver */}
      <Button
        type="button"
        variant="ghost"
        onClick={() => navigate(-1)}
        className="gap-2 -ml-2"
      >
        <ArrowLeft className="h-5 w-5" />
        Volver
      </Button>

      {/* Categoría */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <FileText className="h-6 w-6 text-primary" />
            ¿Qué tipo de cita es?
          </CardTitle>
          <CardDescription>
            Elige la categoría que mejor describa tu cita
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {categories.map(([key, config]) => {
              const Icon = config.icon;
              const isSelected = formData.category === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: key })}
                  className={cn(
                    "flex flex-col items-center gap-2 sm:gap-3 p-4 sm:p-6 rounded-xl border-2 transition-all duration-200",
                    "hover:scale-[1.02] active:scale-[0.98]",
                    isSelected
                      ? `${config.bgColor} text-white border-transparent shadow-medium`
                      : "border-border bg-background hover:border-primary/30"
                  )}
                  aria-pressed={isSelected}
                >
                  <Icon className={cn("h-8 w-8 sm:h-10 sm:w-10", isSelected ? "text-white" : config.color)} />
                  <span className="text-base sm:text-lg font-semibold">{config.label}</span>
                  <span className={cn(
                    "text-xs sm:text-sm text-center",
                    isSelected ? "text-white/80" : "text-muted-foreground"
                  )}>
                    {config.description}
                  </span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Título y descripción */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <FileText className="h-6 w-6 text-primary" />
            ¿De qué se trata?
          </CardTitle>
          <CardDescription>
            Escribe un título claro para recordar fácilmente esta cita
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-lg">
              Título de la cita *
            </Label>
            <Input
              id="title"
              placeholder="Ej: Revisión con el médico de cabecera"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="text-lg"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-lg">
              Notas adicionales (opcional)
            </Label>
            <Input
              id="description"
              placeholder="Ej: Llevar los análisis de sangre"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="text-lg"
            />
          </div>
        </CardContent>
      </Card>

      {/* Fecha y hora */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Calendar className="h-6 w-6 text-primary" />
            ¿Cuándo es la cita?
          </CardTitle>
          <CardDescription>
            Selecciona el día y la hora de tu cita
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-lg flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Fecha *
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="text-lg"
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Hora *
              </Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="text-lg"
                required
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ubicación */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <MapPin className="h-6 w-6 text-primary" />
            ¿Dónde es la cita?
          </CardTitle>
          <CardDescription>
            Añade la dirección o lugar (opcional)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="location" className="text-lg">
              Lugar o dirección
            </Label>
            <Input
              id="location"
              placeholder="Ej: Centro de Salud, Calle Mayor 15"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="text-lg"
            />
          </div>
        </CardContent>
      </Card>

      {/* Recordatorio */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Bell className="h-6 w-6 text-primary" />
            ¿Quieres que te recordemos?
          </CardTitle>
          <CardDescription>
            Activa el recordatorio para no olvidar tu cita
          </CardDescription>
        </CardHeader>
        <CardContent>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, reminder: !formData.reminder })}
            className={cn(
              "flex items-center gap-4 w-full p-5 rounded-xl border-2 transition-all duration-200",
              "hover:scale-[1.01] active:scale-[0.99]",
              formData.reminder
                ? "bg-success/10 border-success text-success"
                : "border-border bg-background text-muted-foreground"
            )}
            aria-pressed={formData.reminder}
          >
            <div className={cn(
              "flex h-12 w-12 items-center justify-center rounded-xl",
              formData.reminder ? "bg-success" : "bg-muted"
            )}>
              {formData.reminder ? (
                <Check className="h-7 w-7 text-white" />
              ) : (
                <Bell className="h-7 w-7 text-muted-foreground" />
              )}
            </div>
            <div className="text-left">
              <p className="text-lg font-semibold">
                {formData.reminder ? 'Recordatorio activado' : 'Sin recordatorio'}
              </p>
              <p className="text-sm opacity-80">
                {formData.reminder
                  ? 'Te avisaremos antes de tu cita'
                  : 'Pulsa para activar el recordatorio'}
              </p>
            </div>
          </button>
        </CardContent>
      </Card>

      {/* Botón guardar */}
      <Button
        type="submit"
        variant="accessible"
        className="w-full gap-3"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <div className="h-6 w-6 animate-spin rounded-full border-4 border-primary-foreground border-t-transparent" />
            Guardando...
          </>
        ) : (
          <>
            <Check className="h-6 w-6" />
            Guardar Cita
          </>
        )}
      </Button>
    </form>
  );
}
