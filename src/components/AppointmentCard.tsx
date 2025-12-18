import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, Clock, MapPin, Trash2, Bell, BellOff } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { categoryConfig, type AppointmentCategory } from '@/lib/categories';
import { cn } from '@/lib/utils';

interface Appointment {
  id: string;
  title: string;
  description?: string;
  category: AppointmentCategory;
  date: string;
  time: string;
  location?: string;
  reminder: boolean;
}

interface AppointmentCardProps {
  appointment: Appointment;
  onDelete?: (id: string) => void;
}

export function AppointmentCard({ appointment, onDelete }: AppointmentCardProps) {
  const category = categoryConfig[appointment.category];
  const CategoryIcon = category.icon;
  
  const appointmentDate = new Date(appointment.date);
  const formattedDate = format(appointmentDate, "EEEE, d 'de' MMMM", { locale: es });
  const isToday = format(new Date(), 'yyyy-MM-dd') === appointment.date;
  const isPast = appointmentDate < new Date(new Date().setHours(0, 0, 0, 0));

  return (
    <Card 
      className={cn(
        "overflow-hidden animate-slide-up",
        isPast && "opacity-60",
        isToday && "ring-2 ring-accent ring-offset-2"
      )}
    >
      <div className={cn("h-2", category.bgColor)} />
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            {/* Category icon */}
            <div className={cn(
              "flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl",
              category.bgColor
            )}>
              <CategoryIcon className="h-7 w-7 text-white" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={cn(
                  "inline-flex items-center rounded-lg px-3 py-1 text-sm font-semibold",
                  category.bgColor,
                  "text-white"
                )}>
                  {category.label}
                </span>
                {isToday && (
                  <span className="inline-flex items-center rounded-lg bg-accent px-3 py-1 text-sm font-bold text-accent-foreground animate-pulse-soft">
                    ¡HOY!
                  </span>
                )}
                {appointment.reminder ? (
                  <Bell className="h-5 w-5 text-success" aria-label="Recordatorio activado" />
                ) : (
                  <BellOff className="h-5 w-5 text-muted-foreground" aria-label="Sin recordatorio" />
                )}
              </div>

              <h3 className="mt-2 text-xl font-bold text-foreground truncate">
                {appointment.title}
              </h3>

              {appointment.description && (
                <p className="mt-1 text-base text-muted-foreground line-clamp-2">
                  {appointment.description}
                </p>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-4 text-base">
                <div className="flex items-center gap-2 text-foreground">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="capitalize font-medium">{formattedDate}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="font-medium">{appointment.time}</span>
                </div>
                {appointment.location && (
                  <div className="flex items-center gap-2 text-foreground">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="font-medium">{appointment.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Delete button */}
          {onDelete && (
            <Button
              variant="ghost"
              size="icon-lg"
              onClick={() => onDelete(appointment.id)}
              className="flex-shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              aria-label={`Eliminar cita: ${appointment.title}`}
            >
              <Trash2 className="h-6 w-6" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
