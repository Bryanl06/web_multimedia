import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, User, ArrowLeft, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().trim().email({ message: "El email no es válido" }),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" }),
});

const signUpSchema = loginSchema.extend({
  fullName: z.string().trim().min(2, { message: "El nombre debe tener al menos 2 caracteres" }),
});

export default function Auth() {
  const [searchParams] = useSearchParams();
  const [isLogin, setIsLogin] = useState(searchParams.get('mode') !== 'signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const validation = loginSchema.safeParse({ email, password });
        if (!validation.success) {
          setError(validation.error.errors[0].message);
          setLoading(false);
          return;
        }

        const { error } = await signIn(email, password);
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            setError('Email o contraseña incorrectos. Por favor, revisa los datos.');
          } else {
            setError('Error al iniciar sesión. Inténtalo de nuevo.');
          }
        } else {
          toast({
            title: "¡Bienvenido!",
            description: "Has iniciado sesión correctamente.",
          });
          navigate('/dashboard');
        }
      } else {
        const validation = signUpSchema.safeParse({ email, password, fullName });
        if (!validation.success) {
          setError(validation.error.errors[0].message);
          setLoading(false);
          return;
        }

        const { error } = await signUp(email, password, fullName);
        if (error) {
          if (error.message.includes('User already registered')) {
            setError('Este email ya está registrado. ¿Quieres iniciar sesión?');
          } else {
            setError('Error al crear la cuenta. Inténtalo de nuevo.');
          }
        } else {
          toast({
            title: "¡Cuenta creada!",
            description: "Revisa tu email para confirmar tu cuenta.",
          });
        }
      }
    } catch (err) {
      setError('Ha ocurrido un error. Por favor, inténtalo de nuevo.');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header simple */}
      <header className="border-b-2 border-border/50 bg-background">
        <div className="container flex h-20 items-center">
          <Link to="/" className="flex items-center gap-3">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-5 w-5" />
              Volver
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8 animate-fade-in">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary shadow-soft">
                <Calendar className="h-8 w-8 text-primary-foreground" />
              </div>
              <span className="text-3xl font-bold text-foreground">
                Cita<span className="text-primary">Fácil</span>
              </span>
            </Link>
          </div>

          <Card className="animate-slide-up">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-2xl">
                {isLogin ? '¡Hola de nuevo!' : 'Crear cuenta nueva'}
              </CardTitle>
              <CardDescription className="text-lg">
                {isLogin
                  ? 'Entra con tu email y contraseña'
                  : 'Rellena los datos para empezar'}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              {error && (
                <div className="mb-6 flex items-start gap-3 rounded-xl bg-destructive/10 border-2 border-destructive/30 p-4 text-destructive animate-scale-in">
                  <AlertCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                  <p className="text-base font-medium">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-lg flex items-center gap-2">
                      <User className="h-5 w-5 text-primary" />
                      Tu nombre
                    </Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Ej: María García"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required={!isLogin}
                      autoComplete="name"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-lg flex items-center gap-2">
                    <Mail className="h-5 w-5 text-primary" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-lg flex items-center gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    Contraseña
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder={isLogin ? 'Tu contraseña' : 'Mínimo 6 caracteres'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      autoComplete={isLogin ? 'current-password' : 'new-password'}
                      className="pr-14"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <Eye className="h-5 w-5 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="accessible"
                  className="w-full mt-6"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="h-6 w-6 animate-spin rounded-full border-4 border-primary-foreground border-t-transparent" />
                      {isLogin ? 'Entrando...' : 'Creando cuenta...'}
                    </>
                  ) : isLogin ? (
                    'Entrar'
                  ) : (
                    'Crear mi cuenta'
                  )}
                </Button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-base text-muted-foreground">
                  {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
                </p>
                <Button
                  variant="link"
                  className="text-lg font-semibold"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError('');
                  }}
                >
                  {isLogin ? 'Crear cuenta nueva' : 'Iniciar sesión'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Help text */}
          <p className="mt-6 text-center text-base text-muted-foreground animate-fade-in">
            Si tienes problemas para entrar, pide ayuda a un familiar.
          </p>
        </div>
      </main>
    </div>
  );
}
