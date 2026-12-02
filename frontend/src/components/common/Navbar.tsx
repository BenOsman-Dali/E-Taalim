import React, { useState, useRef, useEffect } from 'react';
import { useLMS } from '../../context/LMSContext';
import {
  GraduationCap,
  BookOpen,
  LayoutDashboard,
  PlusCircle,
  Award,
  Sparkles,
  UserCheck,
  Briefcase,
  LogIn,
  UserPlus,
  LogOut,
  ChevronDown,
  User,
  ShieldCheck
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    currentRole,
    switchRole,
    currentUser,
    openCourseStudio,
    isAuthenticated,
    openAuthModal,
    logout
  } = useLMS();

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div
            className="flex items-center space-x-3 cursor-pointer select-none"
            onClick={() => setActiveView('catalog')}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-tr from-indigo-700 via-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 font-sans">
                  E-<span className="text-indigo-600">taalim</span>
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                  LMS v2.0
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Système d’Apprentissage en Ligne & Certifications
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 sm:space-x-2">
            <button
              onClick={() => setActiveView('catalog')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                activeView === 'catalog' || activeView === 'course-detail'
                  ? 'bg-indigo-50 text-indigo-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Catalogue</span>
            </button>

            <button
              onClick={() => {
                if (!isAuthenticated) {
                  openAuthModal('login', 'Connectez-vous pour accéder à vos formations et certificats.');
                  return;
                }
                if (currentRole !== 'learner') switchRole('learner');
                setActiveView('learner-dashboard');
              }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                activeView === 'learner-dashboard'
                  ? 'bg-indigo-50 text-indigo-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Mes Formations & Certificats</span>
            </button>

            <button
              onClick={() => {
                if (!isAuthenticated) {
                  openAuthModal('login', 'Connectez-vous avec un compte formateur pour accéder à votre espace.');
                  return;
                }
                if (currentRole !== 'instructor') switchRole('instructor');
                setActiveView('instructor-dashboard');
              }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                activeView === 'instructor-dashboard' || activeView === 'course-studio'
                  ? 'bg-indigo-50 text-indigo-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Espace Formateur</span>
            </button>
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <>
                {/* Direct Create Course CTA (visible for instructor) */}
                {currentRole === 'instructor' && (
                  <button
                    onClick={() => openCourseStudio()}
                    className="hidden lg:inline-flex items-center space-x-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Nouveau Cours</span>
                  </button>
                )}

                {/* Interactive Role Switcher Toggle */}
                <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={() => switchRole('learner')}
                    className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                      currentRole === 'learner'
                        ? 'bg-white text-indigo-600 shadow-sm font-semibold'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                    title="Basculer vers le mode Apprenant"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span className="hidden xs:inline">Apprenant</span>
                  </button>
                  <button
                    onClick={() => switchRole('instructor')}
                    className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                      currentRole === 'instructor'
                        ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                    title="Basculer vers le mode Formateur"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span className="hidden xs:inline">Formateur</span>
                  </button>
                </div>

                {/* User Dropdown Profile Pill */}
                <div className="relative" ref={profileMenuRef}>
                  <button
                    onClick={() => setIsProfileMenuOpen(prev => !prev)}
                    className="flex items-center space-x-2 pl-1 sm:pl-2 py-1 pr-2 rounded-xl border border-transparent hover:border-slate-200 hover:bg-slate-50 transition"
                  >
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover ring-2 ring-indigo-100"
                    />
                    <div className="hidden xl:block text-left">
                      <div className="text-xs font-bold text-slate-800 truncate max-w-[120px]">
                        {currentUser.name}
                      </div>
                      <div className="text-[10px] text-slate-500 flex items-center space-x-1">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            currentRole === 'instructor' ? 'bg-amber-500' : 'bg-emerald-500'
                          }`}
                        />
                        <span>{currentRole === 'instructor' ? 'Formateur' : 'Étudiant'}</span>
                      </div>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {/* Profile Dropdown Menu */}
                  {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                      {/* User Header */}
                      <div className="px-4 py-3 border-b border-slate-100">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {currentUser.name}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate mb-1">
                          {currentUser.email}
                        </p>
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                            currentRole === 'instructor'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}
                        >
                          {currentRole === 'instructor' ? 'Compte Formateur' : 'Compte Apprenant'}
                        </span>
                      </div>

                      {/* Navigation Items */}
                      <div className="py-1 text-xs text-slate-700">
                        <button
                          onClick={() => {
                            setIsProfileMenuOpen(false);
                            if (currentRole === 'learner') {
                              setActiveView('learner-dashboard');
                            } else {
                              setActiveView('instructor-dashboard');
                            }
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center space-x-2"
                        >
                          <LayoutDashboard className="w-4 h-4 text-slate-400" />
                          <span>Tableau de bord</span>
                        </button>

                        <button
                          onClick={() => {
                            setIsProfileMenuOpen(false);
                            setActiveView('learner-dashboard');
                          }}
                          className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center space-x-2"
                        >
                          <Award className="w-4 h-4 text-slate-400" />
                          <span>Mes Certificats & Formations</span>
                        </button>

                        {currentRole === 'instructor' && (
                          <button
                            onClick={() => {
                              setIsProfileMenuOpen(false);
                              openCourseStudio();
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center space-x-2"
                          >
                            <PlusCircle className="w-4 h-4 text-slate-400" />
                            <span>Créer une nouvelle formation</span>
                          </button>
                        )}
                      </div>

                      {/* Logout Action */}
                      <div className="border-t border-slate-100 pt-1">
                        <button
                          onClick={() => {
                            setIsProfileMenuOpen(false);
                            logout();
                          }}
                          className="w-full px-4 py-2 text-left text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center space-x-2 transition"
                        >
                          <LogOut className="w-4 h-4 text-rose-500" />
                          <span>Se déconnecter</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* Unauthenticated Auth Buttons */
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => openAuthModal('login')}
                  className="px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition flex items-center space-x-1.5"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Se connecter</span>
                </button>

                <button
                  onClick={() => openAuthModal('signup')}
                  className="px-3.5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition flex items-center space-x-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>S'inscrire</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Submenu Bar */}
      <div className="flex md:hidden border-t border-slate-200 bg-slate-50 px-3 py-2 justify-around text-xs">
        <button
          onClick={() => setActiveView('catalog')}
          className={`flex items-center space-x-1 px-2 py-1 rounded ${
            activeView === 'catalog' ? 'text-indigo-600 font-bold bg-white shadow-sm' : 'text-slate-600'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Cours</span>
        </button>

        <button
          onClick={() => {
            if (!isAuthenticated) {
              openAuthModal('login', 'Connectez-vous pour suivre votre progression.');
              return;
            }
            if (currentRole !== 'learner') switchRole('learner');
            setActiveView('learner-dashboard');
          }}
          className={`flex items-center space-x-1 px-2 py-1 rounded ${
            activeView === 'learner-dashboard' ? 'text-indigo-600 font-bold bg-white shadow-sm' : 'text-slate-600'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Suivi</span>
        </button>

        <button
          onClick={() => {
            if (!isAuthenticated) {
              openAuthModal('login', 'Connectez-vous pour accéder à l’espace formateur.');
              return;
            }
            if (currentRole !== 'instructor') switchRole('instructor');
            setActiveView('instructor-dashboard');
          }}
          className={`flex items-center space-x-1 px-2 py-1 rounded ${
            activeView === 'instructor-dashboard' ? 'text-indigo-600 font-bold bg-white shadow-sm' : 'text-slate-600'
          }`}
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          <span>Formateur</span>
        </button>

        {!isAuthenticated && (
          <button
            onClick={() => openAuthModal('login')}
            className="flex items-center space-x-1 px-2.5 py-1 rounded bg-indigo-600 text-white font-bold"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Connexion</span>
          </button>
        )}
      </div>
    </header>
  );
};
