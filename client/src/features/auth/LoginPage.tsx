import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ShieldCheck, Sparkles } from 'lucide-react';
import logoImg from '../../assets/logo.jpg';
import { HilitoAvatar } from '../avatar/components/HilitoAvatar';
import { GoogleSignInButton } from './components/GoogleSignInButton';
import { useAuth } from './hooks/useAuth';

export function LoginPage() {
  const { isAuthenticated, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const redirectTo =
    (location.state as { from?: string } | null)?.from || '/';

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleGoogleCredential = async (credential: string) => {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      await loginWithGoogle(credential);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'No pudimos iniciar sesión. Intentá nuevamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-low relative overflow-hidden flex items-center justify-center p-4">
      {/* Subtle pastel ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-peony/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-secondary-container/50 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl border border-[#eedddb] shadow-[0_24px_60px_-14px_rgba(52,76,61,0.14)] overflow-hidden animate-modal-in">
        {/* Warm craft top showcase */}
        <div className="bg-gradient-to-br from-peony/60 via-[#fdf2f3] to-secondary-container/35 px-6 pt-8 pb-6 text-center border-b border-[#eedddb]/60">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-full bg-white p-1 border-2 border-peony shadow-sm overflow-hidden">
              <img
                src={logoImg}
                alt="Logo Entre Hilos"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="w-20 h-20 rounded-full bg-white/90 border border-[#eedddb] shadow-sm flex items-center justify-center overflow-hidden animate-hilito-float">
              <HilitoAvatar size={76} />
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-[#eedddb]/70 text-[11px] font-bold text-evergreen mb-2.5">
            <Sparkles size={11} className="text-mauve" />
            Taller Artesanal Privado
          </div>

          <h1 className="text-2xl font-bold text-evergreen tracking-tight">
            Entre Hilos
          </h1>
          <p className="text-xs sm:text-sm text-text-muted mt-1">
            Ingresá con tu cuenta de Google para gestionar tus pedidos, finanzas y tu Hilito.
          </p>
        </div>

        {/* Sign-in Body */}
        <div className="px-6 sm:px-8 py-7 flex flex-col gap-5 text-center">
          {errorMessage && (
            <div
              role="alert"
              className="rounded-2xl bg-[#ffdad6]/75 border border-[#e8a8a1] px-4 py-3 text-xs text-[#93000a] flex items-start gap-2.5 text-left animate-phrase-in"
            >
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
              <span className="font-medium leading-relaxed">{errorMessage}</span>
            </div>
          )}

          <div className="flex flex-col items-center gap-3">
            <GoogleSignInButton
              onCredential={handleGoogleCredential}
              onError={(msg) => setErrorMessage(msg)}
              disabled={isSubmitting}
            />

            {isSubmitting && (
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-text-muted">
                <svg className="animate-spin w-4 h-4 text-mauve" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Verificando cuenta de Google...
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#eedddb]/60 flex items-center justify-center gap-2 text-[11px] text-text-muted">
            <ShieldCheck size={14} className="text-sage flex-shrink-0" />
            <span>Acceso privado exclusivo para cuentas autorizadas · Sesión de 30 días</span>
          </div>
        </div>
      </div>
    </div>
  );
}
