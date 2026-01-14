import { Link, useLocation } from 'react-router-dom';
import { Calendar, Home, Plus, User, LogOut, Menu, X, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';

export function Header() {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }
  }, []);

  const navItems = [
    { href: '/', label: 'Inicio', icon: Home },
    ...(user
      ? [
          { href: '/dashboard', label: 'Mis Citas', icon: Calendar },
          { href: '/nueva-cita', label: 'Nueva Cita', icon: Plus },
        ]
      : []),
    ...(!isInstalled ? [{ href: '/instalar', label: 'Instalar App', icon: Download }] : []),
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-3 transition-transform hover:scale-105"
          aria-label="Ir a inicio"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-soft">
            <Calendar className="h-7 w-7 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-foreground">
            Cita<span className="text-primary">Fácil</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2" aria-label="Navegación principal">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} to={item.href}>
                <Button
                  variant={isActive(item.href) ? 'default' : 'ghost'}
                  size="lg"
                  className="gap-2"
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        {/* Auth buttons - Desktop */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-base text-muted-foreground">
                Hola, <strong className="text-foreground">{user.email?.split('@')[0]}</strong>
              </span>
              <Button
                variant="outline"
                onClick={() => signOut()}
                className="gap-2"
              >
                <LogOut className="h-5 w-5" />
                Salir
              </Button>
            </>
          ) : (
            <Link to="/auth">
              <Button variant="accessible" className="gap-2">
                <User className="h-5 w-5" />
                Entrar
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon-lg"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-border/50 bg-background animate-fade-in">
          <nav className="container py-4 flex flex-col gap-2" aria-label="Navegación móvil">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link 
                  key={item.href} 
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Button
                    variant={isActive(item.href) ? 'default' : 'ghost'}
                    className="w-full justify-start gap-3 text-lg"
                    size="lg"
                  >
                    <Icon className="h-6 w-6" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
            
            <div className="border-t-2 border-border/50 mt-2 pt-4">
              {user ? (
                <>
                  <p className="px-4 py-2 text-base text-muted-foreground">
                    Conectado como: <strong className="text-foreground">{user.email}</strong>
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      signOut();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full justify-start gap-3 text-lg"
                    size="lg"
                  >
                    <LogOut className="h-6 w-6" />
                    Cerrar Sesión
                  </Button>
                </>
              ) : (
                <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant="accessible"
                    className="w-full justify-start gap-3"
                  >
                    <User className="h-6 w-6" />
                    Entrar / Registrarse
                  </Button>
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
