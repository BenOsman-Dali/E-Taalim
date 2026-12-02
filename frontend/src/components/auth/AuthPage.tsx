import React, { useState, useEffect } from 'react';
import { useLMS } from '../../context/LMSContext';
import { UserRole } from '../../types';
import {
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  GraduationCap,
  Briefcase,
  Sparkles,
  ArrowRight,
  AlertCircle,
  KeyRound,
  ShieldCheck,
  Check,
  Info,
  Video,
  CheckCircle2,
  Award,
  BarChart3
} from 'lucide-react';

export const AuthPage: React.FC = () => {
  const {
    authModalMode,
    authModalMessage,
    setActiveView,
    login,
    register
  } = useLMS();

  const [activeTab, setActiveTab] = useState<'login' | 'signup'>(authModalMode);

  // Form Fields - Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Form Fields - Signup
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupRole, setSignupRole] = useState<UserRole>('learner');
  const [signupTitle, setSignupTitle] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(true);

  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [forgotPasswordNotice, setForgotPasswordNotice] = useState(false);

  useEffect(() => {
    setActiveTab(authModalMode);
    setErrorMessage(null);
    setForgotPasswordNotice(false);
  }, [authModalMode]);

  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: '', color: 'bg-slate-200' };
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass) || /[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 1) return { score: 1, label: 'Faible', color: 'bg-rose-500' };
    if (score === 2) return { score: 2, label: 'Moyen', color: 'bg-amber-500' };
    if (score === 3) return { score: 3, label: 'Bon', color: 'bg-indigo-500' };
    return { score: 4, label: 'Très robuste', color: 'bg-emerald-500' };
  };

  const strength = getPasswordStrength(signupPassword);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!loginEmail.trim() || !loginPassword) {
      setErrorMessage('Veuillez renseigner votre e-mail et votre mot de passe.');
      return;
    }

    setIsLoading(true);
    try {
      const result = await login({
        email: loginEmail,
        password: loginPassword,
        rememberMe
      });

      if (!result.success) {
        setErrorMessage(result.error || 'Identifiants invalides.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Une erreur est survenue lors de la connexion.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!signupName.trim()) {
      setErrorMessage('Veuillez entrer votre nom complet.');
      return;
    }

    if (!signupEmail.trim() || !signupEmail.includes('@')) {
      setErrorMessage('Veuillez entrer une adresse e-mail valide.');
      return;
    }

    if (!signupPassword || signupPassword.length < 6) {
      setErrorMessage('Le mot de passe doit comporter au moins 6 caractères.');
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setErrorMessage('Les mots de passe ne correspondent pas.');
      return;
    }

    if (!acceptTerms) {
      setErrorMessage('Veuillez accepter les conditions d’utilisation de la plateforme.');
      return;
    }

    setIsLoading(true);
    try {
      const result = await register({
        name: signupName,
        email: signupEmail,
        password: signupPassword,
        role: signupRole,
        title: signupTitle || undefined
      });

      if (!result.success) {
        setErrorMessage(result.error || 'Impossible de créer le compte.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Une erreur est survenue lors de l’inscription.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemoLogin = (role: 'learner' | 'instructor') => {
    if (role === 'learner') {
      setLoginEmail('amine.berrada@etudiant.ac.ma');
      setLoginPassword('password123');
    } else {
      setLoginEmail('yassine.elamrani@etaalim.ma');
      setLoginPassword('password123');
    }
    setErrorMessage(null);
  };

  const switchTab = (tab: 'login' | 'signup') => {
    setActiveTab(tab);
    setErrorMessage(null);
    setForgotPasswordNotice(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-5xl w-full mx-auto">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Branding Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 text-white p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-amber-400/10 blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-indigo-200 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Plateforme LMS E-taalim</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight mb-4">
                {activeTab === 'login' ? (
                  <>
                    Content de vous revoir sur{' '}
                    <span className="text-amber-300">E-taalim</span>
                  </>
                ) : (
                  <>
                    Démarrez votre parcours sur{' '}
                    <span className="text-amber-300">E-taalim</span>
                  </>
                )}
              </h1>

              <p className="text-sm text-indigo-100/85 leading-relaxed mb-8">
                {activeTab === 'login'
                  ? 'Accédez à vos formations en cours, reprenez vos leçons vidéo et téléchargez vos certificats officiels.'
                  : 'Créez votre compte gratuitement en quelques secondes pour apprendre avec des formateurs certifiés ou publier vos propres cours.'}
              </p>

              {/* Platform highlights */}
              <div className="space-y-3.5">
                <div className="flex items-center space-x-3 text-xs sm:text-sm text-indigo-100">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-amber-300">
                    <Video className="w-4 h-4" />
                  </div>
                  <span>Cours vidéos structurés &amp; supports PDF</span>
                </div>
                <div className="flex items-center space-x-3 text-xs sm:text-sm text-indigo-100">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>Quiz auto-corrigés avec scoring instantané</span>
                </div>
                <div className="flex items-center space-x-3 text-xs sm:text-sm text-indigo-100">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-sky-300">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <span>Suivi de progression personnalisé</span>
                </div>
                <div className="flex items-center space-x-3 text-xs sm:text-sm text-indigo-100">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-amber-300">
                    <Award className="w-4 h-4" />
                  </div>
                  <span>Certificats de réussite vérifiables</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/10 text-xs text-indigo-200/80">
              Besoin d’un accès immédiat ? Testez la plateforme avec nos comptes de démonstration en 1 clic.
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10">
            {/* Contextual Notice if redirected from a protected action */}
            {authModalMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center space-x-2.5 text-xs sm:text-sm text-indigo-900">
                <Info className="w-4 h-4 text-indigo-600 shrink-0" />
                <span className="font-medium">{authModalMessage}</span>
              </div>
            )}

            {/* Tab Selector */}
            <div className="flex rounded-2xl bg-slate-100 p-1.5 mb-6">
              <button
                type="button"
                onClick={() => switchTab('login')}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center space-x-2 ${
                  activeTab === 'login'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <KeyRound className="w-4 h-4" />
                <span>Se connecter</span>
              </button>

              <button
                type="button"
                onClick={() => switchTab('signup')}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center space-x-2 ${
                  activeTab === 'signup'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Sparkles className="w-4 h-4 text-indigo-500" />
                <span>Créer un compte</span>
              </button>
            </div>

            {/* Error Message Box */}
            {errorMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start space-x-2.5">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600" />
                <div className="leading-relaxed font-medium">{errorMessage}</div>
              </div>
            )}

            {/* Forgot Password Simulated Alert */}
            {forgotPasswordNotice && (
              <div className="mb-5 p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs flex items-start space-x-2.5">
                <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0 text-indigo-600" />
                <div>
                  <p className="font-bold mb-1">Réinitialisation de mot de passe</p>
                  <p className="leading-relaxed">
                    Pour les comptes de test, utilisez le mot de passe démo :{' '}
                    <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-indigo-200 font-semibold text-indigo-700">
                      password123
                    </span>{' '}
                    ou cliquez sur les boutons de test rapide ci-dessous.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                {/* Quick Demo Access Bar */}
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center justify-between">
                    <span>Comptes de test rapide</span>
                    <span className="text-[10px] text-indigo-600 font-semibold">1-clic</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <button
                      type="button"
                      onClick={() => handleQuickDemoLogin('learner')}
                      className="p-2.5 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50 text-slate-700 hover:text-indigo-700 transition flex items-center space-x-2.5 text-left"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <div className="font-bold text-xs truncate">Apprenant</div>
                        <div className="text-[11px] text-slate-400 truncate">Amine Berrada</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickDemoLogin('instructor')}
                      className="p-2.5 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50 text-slate-700 hover:text-indigo-700 transition flex items-center space-x-2.5 text-left"
                    >
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <div className="font-bold text-xs truncate">Formateur</div>
                        <div className="text-[11px] text-slate-400 truncate">Dr. Yassine El Amrani</div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Adresse e-mail
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={e => setLoginEmail(e.target.value)}
                      placeholder="exemple@domaine.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Mot de passe
                    </label>
                    <button
                      type="button"
                      onClick={() => setForgotPasswordNotice(prev => !prev)}
                      className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                      Mot de passe oublié ?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={loginPassword}
                      onChange={e => setLoginPassword(e.target.value)}
                      placeholder="Votre mot de passe"
                      className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(prev => !prev)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                      aria-label="Afficher ou masquer le mot de passe"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember me */}
                <label className="flex items-center space-x-2.5 text-xs text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Rester connecté sur cet appareil</span>
                </label>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition flex items-center justify-center space-x-2"
                >
                  <span>{isLoading ? 'Connexion en cours...' : 'Se connecter'}</span>
                  {!isLoading && <ArrowRight className="w-4 h-4" />}
                </button>

                <p className="text-center text-xs text-slate-500 pt-2">
                  Pas encore de compte ?{' '}
                  <button
                    type="button"
                    onClick={() => switchTab('signup')}
                    className="font-bold text-indigo-600 hover:text-indigo-700"
                  >
                    Créer un compte gratuitement
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleSignupSubmit} className="space-y-4">
                {/* Role selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Je m’inscris en tant que
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSignupRole('learner')}
                      className={`p-3 rounded-xl border text-left transition flex items-center space-x-3 ${
                        signupRole === 'learner'
                          ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-500/15'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          signupRole === 'learner'
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">Apprenant</div>
                        <div className="text-[11px] text-slate-500">Suivre des cours</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSignupRole('instructor')}
                      className={`p-3 rounded-xl border text-left transition flex items-center space-x-3 ${
                        signupRole === 'instructor'
                          ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-500/15'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          signupRole === 'instructor'
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">Formateur</div>
                        <div className="text-[11px] text-slate-500">Créer des cours</div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Nom complet
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={signupName}
                      onChange={e => setSignupName(e.target.value)}
                      placeholder="Ex: Sara El Mansouri"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Adresse e-mail
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      required
                      value={signupEmail}
                      onChange={e => setSignupEmail(e.target.value)}
                      placeholder="sara@exemple.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition"
                    />
                  </div>
                </div>

                {/* Optional Title */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Statut ou spécialité <span className="text-slate-400 font-normal">(optionnel)</span>
                  </label>
                  <input
                    type="text"
                    value={signupTitle}
                    onChange={e => setSignupTitle(e.target.value)}
                    placeholder={
                      signupRole === 'instructor'
                        ? 'Ex: Expert Cloud & DevOps'
                        : 'Ex: Étudiant en génie logiciel'
                    }
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition"
                  />
                </div>

                {/* Password */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Mot de passe
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={signupPassword}
                        onChange={e => setSignupPassword(e.target.value)}
                        placeholder="Min. 6 caractères"
                        className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(prev => !prev)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Confirmer
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        value={signupConfirmPassword}
                        onChange={e => setSignupConfirmPassword(e.target.value)}
                        placeholder="Répétez le mot de passe"
                        className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(prev => !prev)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Password strength meter */}
                {signupPassword && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-500">Sécurité du mot de passe</span>
                      <span className="font-bold text-slate-700">{strength.label}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5 h-1.5">
                      {[1, 2, 3, 4].map(level => (
                        <div
                          key={level}
                          className={`rounded-full transition-colors ${
                            strength.score >= level ? strength.color : 'bg-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Terms */}
                <label className="flex items-start space-x-2.5 text-xs text-slate-600 cursor-pointer select-none">
                  <button
                    type="button"
                    onClick={() => setAcceptTerms(prev => !prev)}
                    className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border transition shrink-0 ${
                      acceptTerms
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {acceptTerms && <Check className="w-3 h-3" />}
                  </button>
                  <span>
                    J’accepte les conditions d’utilisation et la politique de confidentialité d’E-taalim.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition flex items-center justify-center space-x-2"
                >
                  <span>{isLoading ? 'Création du compte...' : 'Créer mon compte'}</span>
                  {!isLoading && <ArrowRight className="w-4 h-4" />}
                </button>

                <p className="text-center text-xs text-slate-500 pt-2">
                  Déjà inscrit ?{' '}
                  <button
                    type="button"
                    onClick={() => switchTab('login')}
                    className="font-bold text-indigo-600 hover:text-indigo-700"
                  >
                    Se connecter
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
