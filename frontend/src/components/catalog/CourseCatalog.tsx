import React, { useState, useMemo } from 'react';
import { useLMS } from '../../context/LMSContext';
import { CourseCard } from './CourseCard';
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  BookOpen,
  Award,
  Video,
  CheckCircle,
  GraduationCap,
  Users
} from 'lucide-react';

export const CourseCatalog: React.FC = () => {
  const { courses, setActiveView, currentRole, switchRole, isAuthenticated, openAuthModal } = useLMS();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [selectedLevel, setSelectedLevel] = useState<string>('Tous');

  const categories = ['Tous', 'Développement Web', 'Intelligence Artificielle', 'Data Science', 'Design & UX', 'Cybersécurité', 'Gestion de Projet'];
  const levels = ['Tous', 'Débutant', 'Intermédiaire', 'Avancé'];

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructorName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchCategory =
        selectedCategory === 'Tous' || course.category === selectedCategory;

      const matchLevel =
        selectedLevel === 'Tous' || course.level === selectedLevel;

      return matchSearch && matchCategory && matchLevel;
    });
  }, [courses, searchQuery, selectedCategory, selectedLevel]);

  return (
    <div className="min-h-screen pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white pt-12 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Abstract background decorative shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-indigo-200 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Système de Gestion d'Apprentissage (LMS) Scalable</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight sm:leading-tight mb-6">
              Apprenez, Évaluez-vous et Obtenez vos{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-indigo-200">
                Certifications Officielles
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed">
              <strong>E-taalim</strong> réunit formateurs et apprenants autour d’une plateforme interactive : 
              cours vidéos structurés en modules, quiz auto-corrigés avec scoring instantané, suivi de progression personnalisé et émission automatique de certificats de fin de formation au format PDF.
            </p>

            {!isAuthenticated && (
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <button
                  onClick={() => openAuthModal('signup')}
                  className="px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-sm shadow-lg shadow-indigo-950/40 transition flex items-center space-x-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Créer un compte apprenant</span>
                </button>
                <button
                  onClick={() => openAuthModal('login')}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 backdrop-blur-sm transition"
                >
                  Déjà membre ? Se connecter
                </button>
              </div>
            )}

            {/* Quick Feature Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2">
              <div className="bg-white/5 border border-white/10 rounded-xl p-3 backdrop-blur-sm">
                <Video className="w-5 h-5 text-indigo-400 mb-1" />
                <h4 className="font-semibold text-xs text-white">Vidéos & Supports</h4>
                <p className="text-[11px] text-slate-400">Modules & documents</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3 backdrop-blur-sm">
                <CheckCircle className="w-5 h-5 text-emerald-400 mb-1" />
                <h4 className="font-semibold text-xs text-white">Quiz Automatiques</h4>
                <p className="text-[11px] text-slate-400">Scoring & feedback direct</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3 backdrop-blur-sm">
                <BookOpen className="w-5 h-5 text-blue-400 mb-1" />
                <h4 className="font-semibold text-xs text-white">Suivi Progression</h4>
                <p className="text-[11px] text-slate-400">Dashboards analytiques</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3 backdrop-blur-sm">
                <Award className="w-5 h-5 text-amber-400 mb-1" />
                <h4 className="font-semibold text-xs text-white">Certificats PDF</h4>
                <p className="text-[11px] text-slate-400">Génération sécurisée</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200/80 p-4 sm:p-6 mb-10">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher un cours, un formateur, une compétence..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 w-full md:w-auto items-center">
              <span className="text-xs font-semibold text-slate-500 mr-1 hidden sm:inline">
                Catégorie:
              </span>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Level Selector */}
            <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <select
                value={selectedLevel}
                onChange={e => setSelectedLevel(e.target.value)}
                className="text-xs font-medium bg-slate-100 text-slate-700 py-1.5 px-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {levels.map(lvl => (
                  <option key={lvl} value={lvl}>
                    Niveau: {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Counter & Quick Sort Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Formations Disponibles
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
              {filteredCourses.length} {filteredCourses.length > 1 ? 'cours' : 'cours'}
            </span>
          </div>

          <div className="text-xs text-slate-500">
            Tous les cours incluent vidéos, documents & quiz certifiants
          </div>
        </div>

        {/* Course Cards Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 mb-1">
              Aucun cours correspondant trouvé
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Essayez de modifier vos critères de recherche ou réinitialisez les filtres.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Tous');
                setSelectedLevel('Tous');
              }}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {/* Call to action for instructors banner */}
        <div className="mt-16 bg-gradient-to-r from-indigo-700 to-indigo-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center space-x-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
              <GraduationCap className="w-4 h-4" />
              <span>Espace Enseignants & Formateurs</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
              Vous êtes enseignant ou expert dans votre domaine ?
            </h3>
            <p className="text-indigo-100 text-sm leading-relaxed">
              Créez vos propres programmes pédagogiques sur E-taalim, téléversez vos vidéos et supports, définissez des évaluations QCM interactives et délivrez des attestations certifiées à vos apprenants.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={() => {
                switchRole('instructor');
                setActiveView('instructor-dashboard');
              }}
              className="px-6 py-3 rounded-xl bg-white text-indigo-900 font-bold text-sm hover:bg-indigo-50 transition shadow-md text-center"
            >
              Accéder au Studio Formateur
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
