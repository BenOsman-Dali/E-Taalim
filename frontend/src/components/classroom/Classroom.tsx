import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ResourceAttachment } from '../../types';
import { useLMS } from '../../context/LMSContext';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  PlayCircle,
  FileText,
  Download,
  HelpCircle,
  Award,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Share2,
  BookmarkCheck,
  Sparkles,
  ExternalLink,
  MessageSquare,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const Classroom: React.FC = () => {
  const {
    courses,
    activeCourseId,
    activeLessonId,
    openClassroom,
    openQuiz,
    setActiveView,
    markLessonComplete,
    toggleLessonComplete,
    getCourseProgress,
    claimCertificate,
    setViewingCertificate,
    saveCourse,
    learnerProgress,
  } = useLMS();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'content' | 'resources' | 'notes'>('content');
  const [personalNote, setPersonalNote] = useState('');
  const [showInlineDoc, setShowInlineDoc] = useState(false);
  const contentSectionRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setShowInlineDoc(false);
  }, [activeLessonId]);

  const handleScrollToContent = () => {
    setActiveTab('content');
    setTimeout(() => {
      contentSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const course = courses.find(c => c.id === activeCourseId);

  // Flattened lessons list to handle Next/Previous
  const handleAddResource = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    const newRes: ResourceAttachment = {
      id: `res-${Date.now()}`,
      name: file.name,
      size: `${Math.round(file.size / 1024)} KB`,
      type: file.type || 'file',
      url: URL.createObjectURL(file),
    };
    if (!course) return;
    const updatedCourse = {
      ...course,
      modules: course.modules.map(m => {
        const updatedLessons = m.lessons.map(l => {
          if (l.id !== activeLessonId) return l;
          const resources = l.resources ? [...l.resources, newRes] : [newRes];
          return { ...l, resources };
        });
        return { ...m, lessons: updatedLessons };
      }),
    };
    saveCourse(updatedCourse);
    // Reset file input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const flattenedLessons = useMemo(() => {
    if (!course) return [];
    return course.modules.flatMap(m => m.lessons);
  }, [course]);

  if (!course) {
    return (
      <div className="p-12 text-center">
        <p>Cours non trouvé</p>
        <button onClick={() => setActiveView('catalog')}>Retour</button>
      </div>
    );
  }

  // Find current active lesson
  const currentLesson = flattenedLessons.find(l => l.id === activeLessonId) || flattenedLessons[0];
  const currentLessonIndex = flattenedLessons.findIndex(l => l.id === currentLesson?.id);
  const currentModule = course.modules.find(m => m.lessons.some(l => l.id === currentLesson?.id));

  const progress = getCourseProgress(course.id);
  const isLessonCompleted = currentLesson
    ? learnerProgress[course.id]?.completedLessonIds.includes(currentLesson.id) ?? false
    : false;

  const handleNextLesson = () => {
    if (currentLessonIndex < flattenedLessons.length - 1) {
      const next = flattenedLessons[currentLessonIndex + 1];
      openClassroom(course.id, next.id);
    }
  };

  const handlePreviousLesson = () => {
    if (currentLessonIndex > 0) {
      const prev = flattenedLessons[currentLessonIndex - 1];
      openClassroom(course.id, prev.id);
    }
  };

  const handleMarkCompleteAndNext = () => {
    if (currentLesson) {
      markLessonComplete(course.id, currentLesson.id);

      // Trigger micro celebration confetti if finishing the last lesson
      if (progress.completedCount + 1 >= progress.totalCount) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      if (currentLessonIndex < flattenedLessons.length - 1) {
        const next = flattenedLessons[currentLessonIndex + 1];
        openClassroom(course.id, next.id);
      }
    }
  };

  const handleCertificateClick = () => {
    if (progress.certificate) {
      setViewingCertificate(progress.certificate);
    } else {
      const cert = claimCertificate(course.id);
      setViewingCertificate(cert);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-65px)] bg-slate-900 text-slate-100 overflow-hidden">
      {/* Top Classroom Bar */}
      <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setActiveView('course-detail')}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition"
            title="Revenir aux détails du cours"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
          >
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <div className="max-w-[200px] sm:max-w-md lg:max-w-xl truncate">
            <h1 className="text-xs sm:text-sm font-bold text-white truncate">
              {course.title}
            </h1>
            <p className="text-[11px] text-slate-400 truncate hidden sm:block">
              {currentModule?.title} • {currentLesson?.title}
            </p>
          </div>
        </div>

        {/* Right side: Overall Progress & Certificate trigger */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <div className="hidden sm:flex items-center space-x-2">
            <div className="text-right">
              <div className="text-[11px] font-semibold text-slate-300">
                Progression : {progress.percent}%
              </div>
              <div className="text-[10px] text-slate-400">
                {progress.completedCount}/{progress.totalCount} leçons
              </div>
            </div>
            <div className="w-24 bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${progress.percent}%` }}
              ></div>
            </div>
          </div>

          {progress.isCourseCompleted ? (
            <button
              onClick={handleCertificateClick}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold text-xs shadow-lg shadow-amber-900/30 hover:brightness-110 transition animate-pulse"
            >
              <Award className="w-4 h-4" />
              <span>Certificat Débloqué !</span>
            </button>
          ) : (
            <div className="hidden lg:flex items-center space-x-1 text-slate-400 text-xs">
              <Award className="w-3.5 h-3.5 text-slate-400" />
              <span>Certificat à 100%</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Workspace Body */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Lesson & Module Syllabus Drawer */}
        <div
          className={`${
            sidebarOpen ? 'w-80 sm:w-88' : 'w-0'
          } transition-all duration-300 ease-in-out bg-slate-950 border-r border-slate-800 flex flex-col shrink-0 z-20 absolute md:static inset-y-0 left-0 overflow-hidden`}
        >
          <div className="p-3.5 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Programme du Cours
            </span>
            <span className="text-[11px] font-semibold bg-indigo-950 text-indigo-400 px-2 py-0.5 rounded border border-indigo-800">
              {progress.completedCount} / {progress.totalCount} terminées
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/80">
            {course.modules.map((module, mIdx) => (
              <div key={module.id} className="p-3">
                <div className="text-xs font-bold text-indigo-400 mb-1 flex items-center justify-between">
                  <span>Module {mIdx + 1}</span>
                  <span className="text-[10px] text-slate-400">
                    {module.lessons.length} leçons
                  </span>
                </div>
                <div className="text-xs font-semibold text-white mb-2 leading-tight">
                  {module.title}
                </div>

                {/* Lessons in this module */}
                <div className="space-y-1">
                  {module.lessons.map(lesson => {
                    const isDone = learnerProgress[course.id]?.completedLessonIds.includes(lesson.id);
                    const isCurrent = lesson.id === currentLesson?.id;

                    return (
                      <div
                        key={lesson.id}
                        onClick={() => {
                          openClassroom(course.id, lesson.id);
                          if (window.innerWidth < 768) setSidebarOpen(false);
                        }}
                        className={`flex items-center justify-between p-2 rounded-lg cursor-pointer text-xs transition ${
                          isCurrent
                            ? 'bg-indigo-600 text-white font-semibold'
                            : isDone
                            ? 'bg-slate-900/60 text-slate-300 hover:bg-slate-800'
                            : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center space-x-2 truncate">
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              toggleLessonComplete(course.id, lesson.id);
                            }}
                            className="shrink-0 hover:scale-110 transition"
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-950" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-600" />
                            )}
                          </button>

                          <span className="truncate">{lesson.title}</span>
                        </div>

                        <span className="text-[10px] text-slate-300 ml-2 shrink-0">
                          {lesson.durationMinutes}m
                        </span>
                      </div>
                    );
                  })}

                  {/* Module Quiz link if exists */}
                  {module.quiz && (
                    <div
                      onClick={() => openQuiz(course.id, module.quiz!.id)}
                      className="mt-2 p-2 rounded-lg bg-amber-950/40 border border-amber-800/40 hover:bg-amber-900/50 cursor-pointer flex items-center justify-between text-xs text-amber-200"
                    >
                      <div className="flex items-center space-x-2">
                        <HelpCircle className="w-4 h-4 text-amber-400" />
                        <span className="font-semibold">{module.quiz.title}</span>
                      </div>
                      {learnerProgress[course.id]?.quizAttempts[module.quiz.id]?.passed ? (
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800">
                          Réussi ✓
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-amber-400">
                          Évaluation
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Course Final Quiz if exists */}
            {course.finalQuiz && (
              <div className="p-3 bg-gradient-to-b from-indigo-950/50 to-slate-950">
                <div
                  onClick={() => openQuiz(course.id, course.finalQuiz!.id)}
                  className="p-3 rounded-xl bg-indigo-900/40 border border-indigo-700/50 hover:bg-indigo-900/70 cursor-pointer flex items-center justify-between text-xs text-white"
                >
                  <div className="flex items-center space-x-2.5">
                    <Award className="w-5 h-5 text-amber-400" />
                    <div>
                      <div className="font-bold">{course.finalQuiz.title}</div>
                      <div className="text-[10px] text-indigo-300">
                        Seuil de réussite: {course.finalQuiz.passingScorePercentage}%
                      </div>
                    </div>
                  </div>
                  {learnerProgress[course.id]?.quizAttempts[course.finalQuiz.id]?.passed ? (
                    <span className="text-[10px] font-bold text-emerald-300 bg-emerald-900/80 px-2 py-0.5 rounded">
                      Validé ✓
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-amber-300 bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
                      Examen Final
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center / Right Learning Content Player */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-slate-900">
          {currentLesson ? (
            <div className="max-w-5xl mx-auto w-full p-4 sm:p-6 lg:p-8 flex flex-col space-y-6">
              {/* Media Container: Video Player or Interactive Screen */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-slate-800">
                {currentLesson.type === 'video' && currentLesson.videoUrl ? (
                  <iframe
                    src={currentLesson.videoUrl}
                    title={currentLesson.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : showInlineDoc ? (
                  <div className="w-full h-full flex flex-col bg-slate-950 text-slate-200">
                    <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800 bg-slate-900/90 shrink-0">
                      <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-400 truncate">
                        <FileText className="w-4 h-4 shrink-0" />
                        <span className="truncate">{currentLesson.title}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={handleScrollToContent}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 hover:text-white transition flex items-center space-x-1 cursor-pointer"
                          title="Faire défiler vers les onglets et notes"
                        >
                          <span>Voir les notes ci-dessous</span>
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setShowInlineDoc(false)}
                          className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                          title="Fermer le lecteur"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-6 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed select-text bg-slate-950">
                      {currentLesson.documentContent || currentLesson.description}
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-indigo-950 p-8 text-center">
                    <FileText className="w-16 h-16 text-indigo-400 mb-4 animate-bounce" />
                    <h3 className="text-xl font-bold text-white mb-2">
                      {currentLesson.title}
                    </h3>
                    <p className="text-sm text-slate-300 max-w-lg mb-6">
                      Support documentaire & guide technique approfondi.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        onClick={handleScrollToContent}
                        className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-indigo-950 transition flex items-center space-x-2 active:scale-95 cursor-pointer"
                      >
                        <span>Consulter les notes et le code ci-dessous</span>
                        <ChevronDown className="w-4 h-4 animate-bounce" />
                      </button>
                      {currentLesson.documentContent && (
                        <button
                          onClick={() => setShowInlineDoc(true)}
                          className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 transition flex items-center space-x-2 active:scale-95 cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4 text-indigo-400" />
                          <span>Lire directement ici</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Lesson Controls & Completion Bar */}
              <div className="bg-slate-950 rounded-2xl p-4 sm:p-5 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3 w-full sm:w-auto">
                  <button
                    onClick={() => toggleLessonComplete(course.id, currentLesson.id)}
                    className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-xs transition ${
                      isLessonCompleted
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-950'
                    }`}
                  >
                    {isLessonCompleted ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Leçon Validée !</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Marquer comme terminé</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                  <button
                    onClick={handlePreviousLesson}
                    disabled={currentLessonIndex === 0}
                    className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Précédent</span>
                  </button>

                  <button
                    onClick={handleNextLesson}
                    disabled={currentLessonIndex === flattenedLessons.length - 1}
                    className="flex items-center space-x-1 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium disabled:opacity-40 disabled:cursor-not-allowed transition"
                  >
                    <span>Suivant</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Direct Quiz Trigger if current module has quiz */}
                  {currentModule?.quiz && (
                    <button
                      onClick={() => openQuiz(course.id, currentModule.quiz!.id)}
                      className="px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition flex items-center space-x-1"
                    >
                      <HelpCircle className="w-4 h-4" />
                      <span>Quiz du Module</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Lesson Tabs: Content / Resources / Notes */}
              <div
                ref={contentSectionRef}
                id="lesson-tabs"
                className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden scroll-mt-6"
              >
                <div className="flex border-b border-slate-800 text-xs font-semibold">
                  <button
                    onClick={() => setActiveTab('content')}
                    className={`px-5 py-3 border-b-2 transition flex items-center space-x-2 ${
                      activeTab === 'content'
                        ? 'border-indigo-500 text-indigo-400 bg-slate-900/50'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Contenu Pédagogique & Synthèse</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('resources')}
                    className={`px-5 py-3 border-b-2 transition flex items-center space-x-2 ${
                      activeTab === 'resources'
                        ? 'border-indigo-500 text-indigo-400 bg-slate-900/50'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Download className="w-4 h-4" />
                    <span>Supports & Téléchargements ({currentLesson.resources?.length || 0})</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('notes')}
                    className={`px-5 py-3 border-b-2 transition flex items-center space-x-2 ${
                      activeTab === 'notes'
                        ? 'border-indigo-500 text-indigo-400 bg-slate-900/50'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <BookmarkCheck className="w-4 h-4" />
                    <span>Mes Notes de Cours</span>
                  </button>
                </div>

                <div className="p-6">
                  {activeTab === 'content' && (
                    <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-4">
                      <div className="text-xs text-indigo-400 uppercase tracking-wider font-bold">
                        {currentModule?.title} • {currentLesson.title}
                      </div>

                      <p className="text-base text-slate-200 font-medium">
                        {currentLesson.description}
                      </p>

                      {currentLesson.documentContent ? (
                        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                          {currentLesson.documentContent}
                        </div>
                      ) : (
                        <p className="text-slate-400 italic">
                          Visionnez la vidéo ci-dessus et suivez les exercices pratiques.
                        </p>
                      )}
                    </div>
                  )}

                  {activeTab === 'resources' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                          Fichiers et documents attachés à cette leçon
                        </h4>
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="px-2 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                        >
                          Ajouter un fichier
                        </button>
                        <input type="file" ref={fileInputRef} onChange={handleAddResource} className="hidden" />
                      </div>

                      {currentLesson.resources && currentLesson.resources.length > 0 ? (
                        currentLesson.resources.map(res => (
                          <div
                            key={res.id}
                            className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition"
                          >
                            <div className="flex items-center space-x-3">
                              <FileText className="w-5 h-5 text-indigo-400" />
                              <div>
                                <div className="text-xs font-bold text-white">{res.name}</div>
                                <div className="text-[11px] text-slate-400">{res.size} • Format {res.type.toUpperCase()}</div>
                              </div>
                            </div>

                            <button
                              onClick={() => alert(`Téléchargement de la ressource : ${res.name}`)}
                              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center space-x-1.5 transition"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Télécharger</span>
                            </button>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8 text-slate-500 text-xs">
                          Aucun fichier externe pour cette leçon. Tout le contenu est accessible directement en ligne.
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'notes' && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                        Prenez vos notes personnelles pendant votre écoute
                      </h4>
                      <textarea
                        value={personalNote}
                        onChange={e => setPersonalNote(e.target.value)}
                        placeholder="Notez ici les concepts clés, commandes de terminal, ou questions à approfondir..."
                        rows={6}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      ></textarea>
                      <div className="flex justify-end">
                        <button
                          onClick={() => alert('Vos notes ont été sauvegardées localement !')}
                          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700 transition"
                        >
                          Enregistrer mes notes
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400">
              Sélectionnez une leçon dans le menu de gauche.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
