import React, { useState } from 'react';
import { useLMS } from '../../context/LMSContext';
import {
  ArrowLeft,
  Clock,
  BookOpen,
  Award,
  Star,
  Users,
  CheckCircle,
  PlayCircle,
  FileText,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  ShieldCheck
} from 'lucide-react';

export const CourseDetail: React.FC = () => {
  const {
    courses,
    activeCourseId,
    setActiveView,
    openClassroom,
    getCourseProgress,
    claimCertificate,
    setViewingCertificate,
    isAuthenticated,
    openAuthModal
  } = useLMS();

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'mod-1': true,
    'mod-ai-1': true,
    'mod-ux-1': true
  });

  const course = courses.find(c => c.id === activeCourseId);

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <p className="text-slate-600 mb-4">Cours introuvable.</p>
        <button
          onClick={() => setActiveView('catalog')}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm"
        >
          Retour au catalogue
        </button>
      </div>
    );
  }

  const progress = getCourseProgress(course.id);
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  const toggleModule = (modId: string) => {
    setExpandedModules(prev => ({
      ...prev,
      [modId]: !prev[modId]
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Top Breadcrumb & Hero */}
      <div className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => setActiveView('catalog')}
            className="inline-flex items-center space-x-1.5 text-slate-400 hover:text-white text-xs font-semibold mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retourner au catalogue des cours</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left 2 Cols: Course Overview Header */}
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-600/80 text-white">
                  {course.category}
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                  Niveau {course.level}
                </span>
                {course.certificateAvailable && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center space-x-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>Certificat Inclus</span>
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 leading-snug">
                {course.title}
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                {course.subtitle}
              </p>

              {/* Meta Stats row */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-300">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-white text-sm">{course.rating.toFixed(1)}</span>
                  <span>({course.reviewCount} avis vérifiés)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4 text-indigo-400" />
                  <span>{course.enrolledCount.toLocaleString()} inscrits</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>{course.durationHours} heures au total</span>
                </div>
              </div>

              {/* Instructor badge */}
              <div className="mt-6 flex items-center space-x-3 pt-6 border-t border-slate-800">
                <img
                  src={course.instructorAvatar}
                  alt={course.instructorName}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-indigo-500/40"
                />
                <div>
                  <div className="text-xs text-slate-400">Enseigné par</div>
                  <div className="text-sm font-bold text-white">{course.instructorName}</div>
                  <div className="text-xs text-slate-400">{course.instructorTitle}</div>
                </div>
              </div>
            </div>

            {/* Right Card: Quick Enroll & Summary */}
            <div className="bg-white text-slate-900 rounded-2xl shadow-xl border border-slate-200 overflow-hidden sticky top-24">
              <div className="relative h-48 w-full bg-slate-900">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <button
                    onClick={() => openClassroom(course.id)}
                    className="w-14 h-14 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition group"
                  >
                    <PlayCircle className="w-8 h-8 group-hover:scale-105 transition" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-2xl font-extrabold text-emerald-600">
                    Accès Gratuit
                  </span>
                  <span className="text-xs text-slate-500 uppercase font-semibold">
                    Plateforme Ouverte
                  </span>
                </div>

                {/* Progress Status Bar if enrolled */}
                {progress.isEnrolled && (
                  <div className="mb-4 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-slate-700">Votre avancement</span>
                      <span className={progress.percent === 100 ? 'text-emerald-600' : 'text-indigo-600'}>
                        {progress.percent}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-indigo-600 h-full rounded-full transition-all"
                        style={{ width: `${progress.percent}%` }}
                      ></div>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {progress.completedCount} sur {progress.totalCount} leçons validées
                    </div>
                  </div>
                )}

                {/* CTA Button */}
                <button
                  onClick={() => {
                    if (!isAuthenticated) {
                      openAuthModal('signup', 'Créez un compte ou connectez-vous pour commencer la formation.');
                      return;
                    }
                    openClassroom(course.id);
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-200 transition mb-3"
                >
                  {progress.isEnrolled ? 'Accéder à la Salle de Cours' : 'Commencer la Formation'}
                </button>

                {/* Direct Certificate Claim if course completed */}
                {progress.isCourseCompleted && (
                  <button
                    onClick={() => {
                      if (progress.certificate) {
                        setViewingCertificate(progress.certificate);
                      } else {
                        claimCertificate(course.id);
                      }
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow transition flex items-center justify-center space-x-1.5 mb-3"
                  >
                    <Award className="w-4 h-4" />
                    <span>Télécharger mon Certificat PDF</span>
                  </button>
                )}

                {/* Included features list */}
                <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Accès illimité 24h/24 sur mobile et ordinateur</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{course.modules.length} modules thématiques structurés</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Quiz et corrections automatiques instantanées</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Attestation officielle de fin de formation (PDF)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Body: Tabs & Syllabus */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Learning Outcomes Box */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <span>Ce que vous allez maîtriser</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                {course.learningOutcomes.map((outcome, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2 shrink-0"></span>
                    <span className="leading-relaxed">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Accordion */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Programme d'Apprentissage Détaillé
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {course.modules.length} modules • {totalLessons} leçons • Évaluations incluses
                  </p>
                </div>
                <button
                  onClick={() => {
                    const allOpen = Object.values(expandedModules).every(v => v);
                    const updated: Record<string, boolean> = {};
                    course.modules.forEach(m => {
                      updated[m.id] = !allOpen;
                    });
                    setExpandedModules(updated);
                  }}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  Tout développer / réduire
                </button>
              </div>

              <div className="space-y-4">
                {course.modules.map((mod, modIdx) => {
                  const isOpen = expandedModules[mod.id] ?? false;
                  return (
                    <div
                      key={mod.id}
                      className="border border-slate-200 rounded-xl overflow-hidden transition-colors"
                    >
                      <button
                        onClick={() => toggleModule(mod.id)}
                        className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 text-left transition"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                            {modIdx + 1}
                          </span>
                          <div>
                            <h3 className="text-sm font-bold text-slate-900">
                              {mod.title}
                            </h3>
                            <p className="text-xs text-slate-500 line-clamp-1">
                              {mod.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3">
                          <span className="text-xs text-slate-500 hidden sm:inline">
                            {mod.lessons.length} {mod.lessons.length > 1 ? 'leçons' : 'leçon'}
                            {mod.quiz ? ' • 1 Quiz' : ''}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-slate-500" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-500" />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="p-4 bg-white divide-y divide-slate-100 text-xs">
                          {mod.lessons.map(lesson => (
                            <div
                              key={lesson.id}
                              onClick={() => {
                                if (!isAuthenticated) {
                                  openAuthModal('login', 'Connectez-vous pour accéder au contenu de cette leçon.');
                                  return;
                                }
                                openClassroom(course.id, lesson.id);
                              }}
                              className="py-2.5 flex items-center justify-between hover:text-indigo-600 cursor-pointer group"
                            >
                              <div className="flex items-center space-x-2.5">
                                {lesson.type === 'video' ? (
                                  <PlayCircle className="w-4 h-4 text-indigo-500 group-hover:scale-110 transition" />
                                ) : (
                                  <FileText className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition" />
                                )}
                                <span className="font-medium text-slate-700 group-hover:text-indigo-600">
                                  {lesson.title}
                                </span>
                              </div>

                              <div className="flex items-center space-x-2 text-slate-500">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{lesson.durationMinutes} min</span>
                              </div>
                            </div>
                          ))}

                          {mod.quiz && (
                            <div
                              onClick={() => {
                                if (!isAuthenticated) {
                                  openAuthModal('login', 'Connectez-vous pour passer cette évaluation QCM.');
                                  return;
                                }
                                openClassroom(course.id);
                              }}
                              className="py-2.5 flex items-center justify-between bg-amber-50/60 -mx-4 px-4 hover:bg-amber-100/70 cursor-pointer text-amber-900 font-medium"
                            >
                              <div className="flex items-center space-x-2.5">
                                <HelpCircle className="w-4 h-4 text-amber-600" />
                                <span>{mod.quiz.title}</span>
                              </div>
                              <span className="text-[11px] font-bold bg-amber-200 text-amber-800 px-2 py-0.5 rounded">
                                Évaluation QCM ({mod.quiz.questions.length} questions)
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Prerequisites */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                Prérequis Recommandés
              </h2>
              <ul className="space-y-2 text-sm text-slate-600">
                {course.prerequisites.map((req, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right sidebar: Instructor Details & Certification Guarantee */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider text-xs text-slate-500">
                À Propos de l'Enseignant
              </h3>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src={course.instructorAvatar}
                  alt={course.instructorName}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-100"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{course.instructorName}</h4>
                  <p className="text-xs text-slate-500">{course.instructorTitle}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Expert engagé pour une transmission pédagogique claire, orientée pratique et résultats.
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-500/10 to-indigo-500/10 border border-amber-200/60 rounded-2xl p-6">
              <div className="flex items-center space-x-2 text-amber-800 font-bold text-sm mb-2">
                <ShieldCheck className="w-5 h-5 text-amber-600" />
                <span>Certification E-taalim</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed mb-3">
                Chaque apprenant ayant validé 100% des modules et obtenu le score minimum au quiz reçoit un diplôme numérique sécurisé vérifiable en ligne.
              </p>
              <div className="text-[11px] font-semibold text-indigo-700 flex items-center space-x-1">
                <span>Format officiel A4 PDF vectoriel haute définition</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
