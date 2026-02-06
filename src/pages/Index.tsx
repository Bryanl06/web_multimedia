import { Link } from 'react-router-dom';
import { Calendar, CheckCircle, UserPlus, HelpCircle, ArrowRight, Stethoscope, FileText, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { useAuth } from '@/contexts/AuthContext';

const features = [
  {
    icon: Calendar,
    title: 'Organiza tus citas',
    description: 'Guarda todas tus citas en un solo lugar, fácil de encontrar y recordar.',
    color: 'bg-primary',
  },
  {
    icon: Stethoscope,
    title: 'Citas médicas',
    description: 'Médico de cabecera, especialistas, análisis... Todo organizado.',
    color: 'bg-category-medical',
  },
  {
    icon: FileText,
    title: 'Trámites y gestiones',
    description: 'Ayuntamiento, Seguridad Social, banco... Sin olvidar nada.',
    color: 'bg-category-social',
  },
  {
    icon: Clock,
    title: 'Recordatorios',
    description: 'Te avisamos antes de cada cita para que no se te olvide.',
    color: 'bg-accent',
  },
];

const steps = [
  {
    number: 1,
    title: 'Entra con tu cuenta',
    description: 'Crea una cuenta gratis o entra si ya tienes una.',
  },
  {
    number: 2,
    title: 'Añade tu cita',
    description: 'Rellena los datos: qué, cuándo y dónde.',
  },
  {
    number: 3,
    title: 'Ya está, ¡listo!',
    description: 'Consulta tus citas cuando quieras.',
  },
];

export default function Index() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary-light to-background py-12 px-4 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-4 sm:mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 sm:px-4 py-2 text-primary animate-fade-in">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="font-semibold text-sm sm:text-base">Simple y accesible para todos</span>
              </div>
              
              <h1 className="mb-4 sm:mb-6 text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl animate-slide-up">
                Gestiona tus citas
                <span className="block text-primary">de forma sencilla</span>
              </h1>
              
              <p className="mb-8 sm:mb-10 text-lg sm:text-xl text-muted-foreground md:text-2xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <strong>Cita Fácil</strong> te ayuda a organizar tus citas médicas, 
                trámites y gestiones. Diseñada para ser <strong>fácil de usar</strong> por todos.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                {user ? (
                  <>
                    <Link to="/dashboard">
                      <Button variant="accessible" size="xl" className="gap-3 w-full sm:w-auto">
                        <Calendar className="h-7 w-7" />
                        Ver mis citas
                        <ArrowRight className="h-6 w-6" />
                      </Button>
                    </Link>
                    <Link to="/nueva-cita">
                      <Button variant="accessible-outline" size="xl" className="gap-3 w-full sm:w-auto">
                        Añadir nueva cita
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/auth">
                      <Button variant="accessible" size="xl" className="gap-3 w-full sm:w-auto">
                        <UserPlus className="h-7 w-7" />
                        Empezar gratis
                        <ArrowRight className="h-6 w-6" />
                      </Button>
                    </Link>
                    <Link to="/auth?mode=login">
                      <Button variant="accessible-outline" size="xl" className="gap-3 w-full sm:w-auto">
                        Ya tengo cuenta
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        </section>

        {/* Features */}
        <section className="py-16 md:py-24" aria-labelledby="features-title">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 id="features-title" className="text-3xl font-bold text-foreground md:text-4xl mb-4">
                ¿Qué puedes hacer?
              </h2>
              <p className="text-lg text-muted-foreground">
                Todo lo que necesitas para no olvidar ninguna cita importante
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card 
                    key={feature.title}
                    className="animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6 flex items-start gap-5">
                      <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl ${feature.color} shadow-soft`}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-base text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 md:py-24 bg-muted/30" aria-labelledby="steps-title">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 id="steps-title" className="text-3xl font-bold text-foreground md:text-4xl mb-4">
                ¿Cómo funciona?
              </h2>
              <p className="text-lg text-muted-foreground">
                Es muy fácil, solo 3 pasos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {steps.map((step, index) => (
                <div 
                  key={step.number}
                  className="text-center animate-slide-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-4xl font-bold text-primary-foreground shadow-glow">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-base text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {!user && (
              <div className="mt-12 text-center animate-fade-in">
                <Link to="/auth">
                  <Button variant="accessible" size="xl" className="gap-3">
                    <UserPlus className="h-7 w-7" />
                    Crear mi cuenta gratis
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Help section */}
        <section className="py-16 md:py-20" aria-labelledby="help-title">
          <div className="container">
            <Card className="max-w-2xl mx-auto bg-primary/5 border-primary/20">
              <CardContent className="p-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <HelpCircle className="h-8 w-8 text-primary" />
                </div>
                <h2 id="help-title" className="text-2xl font-bold text-foreground mb-3">
                  ¿Necesitas ayuda?
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Si tienes dudas sobre cómo usar la aplicación, 
                  no dudes en pedir ayuda a un familiar o amigo.
                </p>
                <p className="text-base text-muted-foreground">
                  Esta aplicación está diseñada para ser <strong>fácil y accesible</strong> para todos.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-border/50 bg-muted/30 py-8">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Calendar className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">
              Cita<span className="text-primary">Fácil</span>
            </span>
          </div>
          <p className="text-base text-muted-foreground">
            Gestiona tus citas de forma sencilla
          </p>
        </div>
      </footer>
    </div>
  );
}
