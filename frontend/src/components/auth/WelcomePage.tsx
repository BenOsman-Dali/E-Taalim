import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useLMS } from '../../context/LMSContext';
import {
  CheckCircle2,
  Sparkles,
  BookOpen,
  Award,
  GraduationCap,
  Briefcase,
  ArrowRight,
  LayoutDashboard,
  PlusCircle,
  Video,
  HelpCircle
} from 'lucide-react';

export const WelcomePage: React.FC = () => {
  const { currentUser, setActiveView, openCourseStudio } = useLMS();
  const isInstructor = currentUser.role === 'instructor';

  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // Ignore confetti errors in headless or restricted environments
    }
  }, []);

  const initials = currentUser.name
    .split(' ')
    .filter(Boolean)
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-slate-50 py-10 sm:py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
          {/* Top celebration banner */}
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-800 text-white px-6 py-10 sm:px-12 sm:py-12 text-center relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-amber-400/15 blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-bold mb-5">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>Compte créé avec succès</span>
              </div>

              <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white text-2xl font-black mb-5 shadow-lg">
                {initials || <Sparkles className="w-8 h-8 text-amber-300" />}
              </div>

              <h1 className="text-2xl sm:text-4xl font-black tracking-tight mb-3">
                Bienvenue sur E-taalim,{' '}
                <span className="text-amber-300">{currentUser.name}</span> !
              </h1>

              <p className="text-sm sm:text-base text-indigo-100/90 max-w-xl leading-relaxed">
                {isInstructor
                  ? 'Votre espace formateur est prêt. Vous pouvez dès maintenant concevoir vos modules, ajouter des quiz et publier vos formations.'
                  : 'Votre compte apprenant est actif. Explorez notre catalogue de formations, suivez votre progression et obtenez vos certificats officiels.'}
              </p>
            </div>
          </div>

          {/* Account Summary & Next Steps */}
          <div className="p-6 sm:p-10 space-y-8">
            {/* Profile summary card */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  {isInstructor ? (
                    <Briefcase className="w-6 h-6" />
                  ) : (
                    <GraduationCap className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm sm:text-base">
                    {currentUser.name}
                  </div>
                  <div className="text-xs text-slate-500">{currentUser.email}</div>
                  {currentUser.title && (
                    <div className="text-xs text-indigo-600 font-medium mt-0.5">
                      {currentUser.title}
                    </div>
                  )}
                </div>
              </div>

              <span
                className={`inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full text-xs font-bold ${
                  isInstructor
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {isInstructor ? 'Compte Formateur' : 'Compte Apprenant'}
              </span>
            </div>

            {/* Quick overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl border border-slate-200 bg-white">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                  <Video className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">
                  {isInstructor ? 'Studio de cours' : 'Cours structurés'}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {isInstructor
                    ? 'Organisez vos vidéos et supports PDF par modules.'
                    : 'Apprenez à votre rythme avec des leçons vidéo et documents.'}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-white">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">
                  Quiz interactifs
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {isInstructor
                    ? 'Évaluez vos apprenants avec des QCM auto-corrigés.'
                    : 'Validez vos acquis grâce aux quiz à correction instantanée.'}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-white">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">
                  Certificats PDF
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {isInstructor
                    ? 'Délivrez automatiquement des certificats de réussite.'
                    : 'Téléchargez votre certificat officiel dès la fin du cours.'}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
              {isInstructor ? (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveView('instructor-dashboard')}
                    className="flex-1 py-3.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition flex items-center justify-center space-x-2"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Accéder à l’Espace Formateur</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openCourseStudio()}
                    className="flex-1 py-3.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition flex items-center justify-center space-x-2"
                  >
                    <PlusCircle className="w-4 h-4 text-indigo-600" />
                    <span>Créer une formation</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveView('catalog')}
                    className="flex-1 py-3.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition flex items-center justify-center space-x-2"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Explorer le catalogue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveView('learner-dashboard')}
                    className="flex-1 py-3.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition flex items-center justify-center space-x-2"
                  >
                    <LayoutDashboard className="w-4 h-4 text-indigo-600" />
                    <span>Mes Formations &amp; Certificats</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
