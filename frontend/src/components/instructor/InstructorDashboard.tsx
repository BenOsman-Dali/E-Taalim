import React from 'react';
import { useLMS } from '../../context/LMSContext';
import {
  PlusCircle,
  BookOpen,
  Users,
  Award,
  TrendingUp,
  Edit,
  Trash2,
  Eye,
  CheckCircle2,
  FileVideo,
  FileText,
  HelpCircle,
  Sparkles
} from 'lucide-react';

export const InstructorDashboard: React.FC = () => {
  const {
    courses,
    openCourseStudio,
    openCourseDetail,
    deleteCourse,
    currentUser
  } = useLMS();

  // Instructor's own courses or all courses
  const instructorCourses = courses;

  const totalEnrollments = instructorCourses.reduce((acc, c) => acc + c.enrolledCount, 0);
  const totalLessons = instructorCourses.reduce(
    (acc, c) => acc + c.modules.reduce((mAcc, m) => mAcc + m.lessons.length, 0),
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Instructor Welcome Header */}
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
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                  Espace Formateur Référent
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{currentUser.email}</p>
              <p className="text-xs text-slate-600 mt-0.5">
                {currentUser.title || 'Lead Formateur E-taalim'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={() => openCourseStudio()}
              className="w-full md:w-auto px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 transition flex items-center justify-center space-x-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Créer une Nouvelle Formation</span>
            </button>
          </div>
        </div>

        {/* Analytics Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Formations Publiées
              </span>
              <BookOpen className="w-5 h-5 text-indigo-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {instructorCourses.length}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              {totalLessons} leçons & supports créés
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Apprenants
              </span>
              <Users className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {totalEnrollments.toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-600 font-medium mt-1">
              Inscrits actifs sur la plateforme
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Taux de Complétion
              </span>
              <TrendingUp className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              84.6%
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Moyenne générale sur les modules
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Satisfaction Moyenne
              </span>
              <Award className="w-5 h-5 text-amber-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              4.9 / 5
            </div>
            <div className="text-[11px] text-amber-600 font-medium mt-1">
              Sur +700 avis d'apprenants
            </div>
          </div>
        </div>

        {/* Management Table of Created Courses */}
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Gestion des Formations & Contenus
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Ajoutez des vidéos, documents, configurez les modules et les évaluations QCM.
              </p>
            </div>

            <button
              onClick={() => openCourseStudio()}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition flex items-center space-x-1.5 shadow-sm"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Ajouter un cours</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {instructorCourses.map(course => {
              const modulesCount = course.modules.length;
              const lessonsCount = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
              const quizzesCount = course.modules.filter(m => !!m.quiz).length + (course.finalQuiz ? 1 : 0);

              return (
                <div
                  key={course.id}
                  className="p-5 sm:p-6 hover:bg-slate-50/70 transition flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shrink-0"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700">
                          {course.category}
                        </span>
                        <span className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          Niveau {course.level}
                        </span>
                        {course.certificateAvailable && (
                          <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                            Certifiant
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1">
                        {course.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center space-x-1">
                          <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                          <span>{modulesCount} modules • {lessonsCount} leçons</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
                          <span>{quizzesCount} quiz</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Users className="w-3.5 h-3.5 text-emerald-500" />
                          <span>{course.enrolledCount} apprenants</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="flex items-center space-x-2 w-full lg:w-auto justify-end pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                    <button
                      onClick={() => openCourseDetail(course.id)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center space-x-1 transition"
                      title="Prévisualiser la page du cours"
                    >
                      <Eye className="w-4 h-4" />
                      <span className="hidden sm:inline">Aperçu</span>
                    </button>

                    <button
                      onClick={() => openCourseStudio(course.id)}
                      className="px-3.5 py-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center space-x-1.5 transition"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Éditer le Studio</span>
                    </button>

                    <button
                      onClick={() => {
                        if (confirm(`Confirmez-vous la suppression du cours "${course.title}" ?`)) {
                          deleteCourse(course.id);
                        }
                      }}
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                      title="Supprimer ce cours"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
