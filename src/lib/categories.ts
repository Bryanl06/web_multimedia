import { Calendar, Stethoscope, FileText, User, HelpCircle, LucideIcon } from 'lucide-react';

export type AppointmentCategory = 'medical' | 'social' | 'personal' | 'other';

interface CategoryConfig {
  label: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  description: string;
}

export const categoryConfig: Record<AppointmentCategory, CategoryConfig> = {
  medical: {
    label: 'Médico',
    icon: Stethoscope,
    color: 'text-category-medical',
    bgColor: 'bg-category-medical',
    description: 'Citas médicas, especialistas, análisis...',
  },
  social: {
    label: 'Trámites',
    icon: FileText,
    color: 'text-category-social',
    bgColor: 'bg-category-social',
    description: 'Ayuntamiento, Seguridad Social, gestiones...',
  },
  personal: {
    label: 'Personal',
    icon: User,
    color: 'text-category-personal',
    bgColor: 'bg-category-personal',
    description: 'Citas personales, familia, amigos...',
  },
  other: {
    label: 'Otros',
    icon: Calendar,
    color: 'text-category-other',
    bgColor: 'bg-category-other',
    description: 'Otras citas y recordatorios...',
  },
};

export const getCategoryLabel = (category: AppointmentCategory): string => {
  return categoryConfig[category]?.label || 'Otros';
};

export const getCategoryIcon = (category: AppointmentCategory): LucideIcon => {
  return categoryConfig[category]?.icon || HelpCircle;
};

export const getCategoryColor = (category: AppointmentCategory): string => {
  return categoryConfig[category]?.color || 'text-muted-foreground';
};

export const getCategoryBgColor = (category: AppointmentCategory): string => {
  return categoryConfig[category]?.bgColor || 'bg-muted';
};
