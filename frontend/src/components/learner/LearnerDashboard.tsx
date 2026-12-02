import React, { useState } from 'react';
import { useLMS } from '../../context/LMSContext';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  PlayCircle,
  TrendingUp,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Calendar,
  ExternalLink
} from 'lucide-react';
import { downloadCertificatePDF } from '../../utils/pdfGenerator';

export const LearnerDashboard: React.FC = () => {
  const {
    currentUser,
    courses,
    learnerProgress,
    openClassroom,
    openCourseDetail,
    setViewingCertificate,
    setActiveView
  } = useLMS();

  const [activeTab, setActiveTab] = useState<'courses' | 'certificates' | 'quizzes'>('courses');

  // Enrolled courses
  const enrolledCourseIds = Object.keys(learnerProgress);
  const enrolledCourses = courses.filter(c => enrolledCourseIds.includes(c.id));

  // Computed metrics
  const completedCoursesCount = enrolledCourses.filter(c => {
    const prog = learnerProgress[c.id];
    const totalLessons = c.modules.reduce((acc, m) => acc + m.lessons.length, 0);
    return prog && prog.completedLessonIds.length >= totalLessons;
  }).length;

  const certificates = Object.values(learnerProgress)
    .map(p => p.certificate)
    .filter(Boolean) as import('../../types').CertificateData[];

  // All quiz attempts
  const allAttempts = Object.entries(learnerProgress).flatMap(([cId, prog]) => {
    const c = courses.find(course => course.id === cId);
    return Object.entries(prog.quizAttempts).map(([qId, attempt]) => ({
      courseTitle: c?.title || 'Cours',
      courseId: cId,
      ...attempt
    }));
  });

  const averageQuizScore = allAttempts.length > 0
    ? Math.round(allAttempts.reduce((acc, curr) => acc + curr.scorePercentage, 0) / allAttempts.length)
    : 0;

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Learner Profile Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-5">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-indigo-50 shadow-md"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {currentUser.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
                  Apprenant Actif
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{currentUser.email}</p>
              <p className="text-xs text-indigo-600 font-medium mt-0.5">
                {currentUser.title || 'Étudiant en apprentissage continu'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setActiveView('catalog')}
              className="w-full md:w-auto px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-sm flex items-center justify-center space-x-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span>Explorer de Nouveaux Cours</span>
            </button>
          </div>
        </div>

        {/* 4 Analytics Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Formations Suivies
              </span>
              <BookOpen className="w-5 h-5 text-indigo-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {enrolledCourses.length}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Modules en cours d'étude
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Complétées à 100%
              </span>
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {completedCoursesCount}
            </div>
            <div className="text-[11px] text-emerald-600 font-medium mt-1">
              Toutes leçons validées
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Score Moyen Quiz
              </span>
              <TrendingUp className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {averageQuizScore}%
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Sur {allAttempts.length} évaluations passées
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Certificats Gagnés
              </span>
              <Award className="w-5 h-5 text-amber-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {certificates.length}
            </div>
            <div className="text-[11px] text-amber-600 font-medium mt-1">
              Prêts pour téléchargement PDF
            </div>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="flex border-b border-slate-200 text-xs sm:text-sm font-semibold">
            <button
              onClick={() => setActiveTab('courses')}
              className={`px-6 py-4 border-b-2 transition flex items-center space-x-2 ${
                activeTab === 'courses'
                  ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Mes Formations en Cours ({enrolledCourses.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('certificates')}
              className={`px-6 py-4 border-b-2 transition flex items-center space-x-2 ${
                activeTab === 'certificates'
                  ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Certificats & Attestations ({certificates.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('quizzes')}
              className={`px-6 py-4 border-b-2 transition flex items-center space-x-2 ${
                activeTab === 'quizzes'
                  ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Historique des Évaluations ({allAttempts.length})</span>
            </button>
          </div>

          <div className="p-6">
            {/* Courses Tab */}
            {activeTab === 'courses' && (
              <div className="space-y-4">
                {enrolledCourses.length > 0 ? (
                  enrolledCourses.map(course => {
                    const prog = learnerProgress[course.id];
                    const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
                    const completedCount = prog?.completedLessonIds.length || 0;
                    const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
                    const isDone = percent === 100;

                    return (
                      <div
                        key={course.id}
                        className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 hover:border-slate-300 transition flex flex-col md:flex-row items-center justify-between gap-4"
                      >
                        <div className="flex items-center space-x-4 w-full md:w-auto">
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0"
                          />
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="text-[11px] font-bold text-indigo-600 uppercase">
                                {course.category}
                              </span>
                              <span className="text-slate-400">•</span>
                              <span className="text-xs text-slate-500">
                                {course.durationHours}h de contenu
                              </span>
                            </div>
                            <h3 className="text-sm sm:text-base font-bold text-slate-900 line-clamp-1">
                              {course.title}
                            </h3>
                            <div className="text-xs text-slate-500 mt-1">
                              Enseignant : {course.instructorName}
                            </div>
                          </div>
                        </div>

                        {/* Progress meter */}
                        <div className="w-full md:w-64 space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-slate-600">Avancement</span>
                            <span className={isDone ? 'text-emerald-600' : 'text-indigo-600'}>
                              {percent}% ({completedCount}/{totalLessons} leçons)
                            </span>
                          </div>
                          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                isDone ? 'bg-emerald-500' : 'bg-indigo-600'
                              }`}
                              style={{ width: `${percent}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
                          <button
                            onClick={() => openClassroom(course.id)}
                            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition flex items-center space-x-1.5"
                          >
                            <span>{isDone ? 'Revoir' : 'Continuer'}</span>
                            <PlayCircle className="w-4 h-4" />
                          </button>

                          {isDone && (
                            <button
                              onClick={() => {
                                if (prog.certificate) {
                                  setViewingCertificate(prog.certificate);
                                }
                              }}
                              className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition flex items-center space-x-1"
                              title="Voir mon certificat"
                            >
                              <Award className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-12">
                    <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-slate-800">
                      Vous n'êtes inscrit à aucun cours pour le moment
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 mb-4">
                      Parcourez le catalogue et rejoignez une formation dès aujourd'hui.
                    </p>
                    <button
                      onClick={() => setActiveView('catalog')}
                      className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl"
                    >
                      Découvrir les cours
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Certificates Tab */}
            {activeTab === 'certificates' && (
              <div className="space-y-4">
                {certificates.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {certificates.map(cert => (
                      <div
                        key={cert.certificateId}
                        className="bg-gradient-to-br from-amber-50/50 to-indigo-50/30 border border-amber-200/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs text-amber-700 font-semibold mb-2">
                            <span className="flex items-center space-x-1">
                              <Award className="w-4 h-4 text-amber-600" />
                              <span>Certificat Officiel E-taalim</span>
                            </span>
                            <span className="font-mono text-[10px] bg-amber-100 px-2 py-0.5 rounded text-amber-800">
                              {cert.verificationCode}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-slate-900 mb-1">
                            {cert.courseTitle}
                          </h3>

                          <div className="text-xs text-slate-600 space-y-0.5 mt-2">
                            <div>Apprenant : <strong>{cert.learnerName}</strong></div>
                            <div>Délivré le : <strong>{cert.issueDate}</strong></div>
                            <div>Score d'évaluation : <strong>{cert.gradePercentage}%</strong></div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 mt-4 border-t border-amber-200/60">
                          <button
                            onClick={() => setViewingCertificate(cert)}
                            className="text-xs font-bold text-indigo-700 hover:text-indigo-900 flex items-center space-x-1"
                          >
                            <span>Aperçu en ligne</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => downloadCertificatePDF(cert)}
                            className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm transition flex items-center space-x-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Télécharger PDF</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-slate-800">
                      Aucun certificat obtenu pour le moment
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Complétez 100% des modules d'un cours et réussissez l'évaluation finale pour débloquer votre certificat officiel PDF.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Quizzes Tab */}
            {activeTab === 'quizzes' && (
              <div className="space-y-3">
                {allAttempts.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {allAttempts.map((attempt, idx) => (
                      <div
                        key={idx}
                        className="py-3.5 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                              attempt.passed
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {attempt.passed ? '✓' : '✕'}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-sm">
                              {attempt.courseTitle}
                            </div>
                            <div className="text-slate-500 text-[11px]">
                              Passé le {new Date(attempt.attemptDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className={`font-bold text-sm ${attempt.passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                              {attempt.scorePercentage}%
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {attempt.earnedPoints} / {attempt.totalPoints} points
                            </div>
                          </div>

                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              attempt.passed
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}
                          >
                            {attempt.passed ? 'Réussi' : 'À refaire'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-slate-500 text-xs">
                    Aucun quiz passé pour le moment.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
