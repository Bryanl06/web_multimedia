import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  Mail,
  Lock,
  User,
  ArrowLeft,
  Eye,
  EyeOff,
  AlertCircle,
  Calendar,
} from 'lucide-react';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

/* =========================
   VALIDATION SCHEMAS
========================= */

const loginSchema = z.object({
  email: z.string().trim().email('El email no es válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

const signUpSchema = loginSchema.extend({
  fullName: z
    .string()
    .trim()
    .min(2, 'El nombre debe tener al menos 2 caracteres'),
});

/* =========================
   COMPONENT
========================= */

export default function Auth() {
  const [searchParams] = useSearchParams();
  const [isLogin, setIsLogin] = useState(searchParams.get('mode') !== 'signup');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  /* =========================
     REDIRECT IF LOGGED IN
  ========================= */

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  /* =========================
     SUBMIT HANDLER
  ========================= */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        const validation = loginSchema.safeParse({ email, password });
        if (!validation.success) {
          setError(validation.error.issues[0].message);
          setLoading(false);
          return;
        }

        const { error } = await signIn(email, password);

        if (error) {
          setError(
            error.message.includes('Invalid login credentials')
              ? 'Email o contraseña incorrectos.'
              : 'Error al iniciar sesión. Inténtalo de nuevo.'
          );
          setLoading(false);
          return;
        }

        toast({
          title: '¡Bienvenido!',
          description: 'Has iniciado sesión correctamente.',
        });

        navigate('/dashboard');
      } else {
        const validation = signUpSchema.safeParse({
          email,
          password,
          fullName,
        });

        if (!validation.success) {
          setError(validation.error.issues[0].message);
          setLoading(false);
          return;
        }

        const { error } = await signUp(email, password, fullName);

        if (error) {
          setError(
            error.message.includes('User already registered')
              ? 'Este email ya está registrado. ¿Quieres iniciar sesión?'
              : 'Error al crear la cuenta. Inténtalo de nuevo.'
          );
          setLoading(false);
          return;
        }

        toast({
          title: '¡Cuenta creada!',
          description: 'Revisa tu email para confirmar tu cuenta.',
        });

        setIsLogin(true);
      }
    } catch {
      setError('Ha ocurrido un error inesperado.');
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     RENDER
  ========================= */

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* HEADER */}
      <header className="border-b-2 border-border/50 bg-background">
        <div className="container flex h-16 sm:h-20 items-center px-4">
          <Link to="/" className="flex items-center gap-3">
            <Button variant="ghost" className="gap-2 text-sm sm:text-base">
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              Volver
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 py-8 sm:py-12">
        <div className="w-full max-w-md">
          {/* LOGO */}
          <div className="text-center mb-6 sm:mb-8">
            <Link to="/" className="inline-flex items-center gap-2 sm:gap-3">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-primary shadow-soft">
                <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-primary-foreground" />
              </div>
              <span className="text-2xl sm:text-3xl font-bold">
                Cita<span className="text-primary">Fácil</span>
              </span>
            </Link>
          </div>

          <Card>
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
                <div className="mb-6 flex items-start gap-3 rounded-xl bg-destructive/10 border-2 border-destructive/30 p-4 text-destructive">
                  <AlertCircle className="h-6 w-6 mt-0.5" />
                  <p className="text-base font-medium">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-lg flex gap-2">
                      <User className="h-5 w-5 text-primary" />
                      Tu nombre
                    </Label>
                    <Input
                      id="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      autoComplete="name"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-lg flex gap-2">
                    <Mail className="h-5 w-5 text-primary" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-lg flex gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    Contraseña
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete={
                        isLogin ? 'current-password' : 'new-password'
                      }
                      className="pr-14"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2"
                      onClick={() => setShowPassword((v) => !v)}
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </Button>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="accessible"
                  className="w-full"
                  disabled={loading}
                >
                  {loading
                    ? isLogin
                      ? 'Entrando...'
                      : 'Creando cuenta...'
                    : isLogin
                    ? 'Entrar'
                    : 'Crear mi cuenta'}
                </Button>
              </form>

              <div className="mt-8 text-center">
                <Button
                  variant="link"
                  onClick={() => {
                    setIsLogin((v) => !v);
                    setError(null);
                  }}
                >
                  {isLogin ? 'Crear cuenta nueva' : 'Iniciar sesión'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
