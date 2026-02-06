import { useState, useEffect } from 'react';
import { Download, CheckCircle, Smartphone, Monitor, Share, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Header } from '@/components/Header';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function Install() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Detect iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(iOS);

    // Detect Android
    const android = /Android/.test(navigator.userAgent);
    setIsAndroid(android);

    // Listen for the beforeinstallprompt event
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8 max-w-2xl">
        <div className="mb-8 text-center animate-fade-in">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary shadow-glow">
            <Smartphone className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Instala Cita Fácil
          </h1>
          <p className="text-lg text-muted-foreground">
            Usa la app como si fuera una aplicación de tu teléfono
          </p>
        </div>

        {isInstalled ? (
          <Card className="animate-slide-up">
            <CardContent className="p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
                <CheckCircle className="h-10 w-10 text-success" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                ¡Ya está instalada!
              </h2>
              <p className="text-lg text-muted-foreground">
                Cita Fácil ya está instalada en tu dispositivo. 
                Búscala en tu pantalla de inicio.
              </p>
            </CardContent>
          </Card>
        ) : deferredPrompt ? (
          <Card className="animate-slide-up">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                ¿Quieres instalar la app?
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Podrás acceder desde tu pantalla de inicio, sin necesidad de abrir el navegador.
              </p>
              <Button
                variant="accessible"
                size="xl"
                onClick={handleInstall}
                className="gap-3"
              >
                <Download className="h-7 w-7" />
                Instalar Cita Fácil
              </Button>
            </CardContent>
          </Card>
        ) : isIOS ? (
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle className="text-2xl">Cómo instalar en iPhone/iPad</CardTitle>
              <CardDescription className="text-lg">
                Sigue estos pasos sencillos:
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground">
                  1
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    Pulsa el botón de "Compartir"
                  </p>
                  <p className="text-base text-muted-foreground">
                    Es el cuadrado con la flecha hacia arriba
                  </p>
                  <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    <Share className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground">
                  2
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    Busca "Añadir a pantalla de inicio"
                  </p>
                  <p className="text-base text-muted-foreground">
                    Desliza hacia abajo en el menú hasta encontrarlo
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground">
                  3
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    Pulsa "Añadir"
                  </p>
                  <p className="text-base text-muted-foreground">
                    ¡Listo! Ya tienes Cita Fácil en tu pantalla de inicio
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : isAndroid ? (
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle className="text-2xl">Cómo instalar en Android</CardTitle>
              <CardDescription className="text-lg">
                Sigue estos pasos sencillos:
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground">
                  1
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    Pulsa el menú (tres puntos)
                  </p>
                  <p className="text-base text-muted-foreground">
                    Está arriba a la derecha del navegador
                  </p>
                  <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    <MoreVertical className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground">
                  2
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    Pulsa "Instalar aplicación" o "Añadir a pantalla de inicio"
                  </p>
                  <p className="text-base text-muted-foreground">
                    El nombre puede variar según tu navegador
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground">
                  3
                </div>
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    Confirma la instalación
                  </p>
                  <p className="text-base text-muted-foreground">
                    ¡Listo! Ya tienes Cita Fácil en tu pantalla de inicio
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="animate-slide-up">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <Monitor className="h-7 w-7" />
                Usando en ordenador
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground mb-4">
                En ordenadores puedes usar Cita Fácil directamente desde el navegador. 
                Para una mejor experiencia, puedes añadirla como favorito.
              </p>
              <p className="text-base text-muted-foreground">
                Si usas Chrome, también puedes instalarla desde el menú del navegador 
                → "Instalar Cita Fácil..."
              </p>
            </CardContent>
          </Card>
        )}

        {/* Benefits */}
        <div className="mt-8 space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-xl font-bold text-foreground text-center">
            Ventajas de instalar la app
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-5 flex items-center gap-4">
                <CheckCircle className="h-8 w-8 text-success flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Acceso rápido</p>
                  <p className="text-sm text-muted-foreground">Desde tu pantalla de inicio</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 flex items-center gap-4">
                <CheckCircle className="h-8 w-8 text-success flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Funciona sin internet</p>
                  <p className="text-sm text-muted-foreground">Consulta tus citas offline</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 flex items-center gap-4">
                <CheckCircle className="h-8 w-8 text-success flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Pantalla completa</p>
                  <p className="text-sm text-muted-foreground">Sin barra del navegador</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 flex items-center gap-4">
                <CheckCircle className="h-8 w-8 text-success flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Siempre actualizada</p>
                  <p className="text-sm text-muted-foreground">Se actualiza automáticamente</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
