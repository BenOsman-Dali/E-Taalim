import React, { useState, useEffect } from 'react';
import { useLMS } from '../../context/LMSContext';
import { Course, Module, Lesson, Quiz, QuizQuestion } from '../../types';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  Video,
  FileText,
  HelpCircle,
  Clock,
  Layers,
  Sparkles,
  Upload,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const CourseStudio: React.FC = () => {
  const {
    courses,
    editingCourseId,
    saveCourse,
    setActiveView,
    currentUser
  } = useLMS();

  // Find existing course or initialize template for a new one
  const existingCourse = courses.find(c => c.id === editingCourseId);

  const [formData, setFormData] = useState<Course>(() => {
    if (existingCourse) return existingCourse;

    const newId = `course-${Date.now()}`;
    return {
      id: newId,
      title: 'Nouvelle Formation Professionnelle',
      subtitle: 'Description courte et attractive pour les apprenants...',
      description: 'Présentez en détail les enjeux, la méthodologie et le public cible de cette formation.',
      category: 'Développement Web',
      level: 'Débutant',
      language: 'Français',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
      instructorId: currentUser.id,
      instructorName: currentUser.name,
      instructorAvatar: currentUser.avatar,
      instructorTitle: currentUser.title || 'Formateur Expert',
      durationHours: 12,
      rating: 5.0,
      reviewCount: 1,
      enrolledCount: 0,
      isPublished: true,
      certificateAvailable: true,
      createdAt: new Date().toISOString().split('T')[0],
      learningOutcomes: [
        'Comprendre les concepts théoriques et fondamentaux',
        'Réaliser des cas pratiques en autonomie'
      ],
      prerequisites: [
        'Aucun prérequis spécifique requis'
      ],
      modules: [
        {
          id: `mod-${Date.now()}-1`,
          courseId: newId,
          title: 'Module 1 : Introduction & Prise en main',
          description: 'Présentation générale et installation des outils nécessaires.',
          order: 1,
          lessons: [
            {
              id: `les-${Date.now()}-1`,
              moduleId: `mod-${Date.now()}-1`,
              title: 'Bienvenue dans la formation',
              description: 'Tour d’horizon du programme et des objectifs.',
              durationMinutes: 15,
              type: 'video',
              videoUrl: 'https://www.youtube.com/embed/SqcY0GlETPk',
              documentContent: '# Bienvenue\nPrenez des notes et suivez chaque étape avec attention.',
              order: 1
            }
          ],
          quiz: {
            id: `quiz-${Date.now()}-1`,
            courseId: newId,
            moduleId: `mod-${Date.now()}-1`,
            title: 'Quiz de validation du Module 1',
            description: 'Vérifiez la compréhension des notions abordées.',
            passingScorePercentage: 70,
            questions: [
              {
                id: `q-${Date.now()}-1`,
                question: 'Quel est l’objectif principal de cette première étape ?',
                options: [
                  'Poser des bases solides et méthodiques',
                  'Sauter les étapes sans comprendre',
                  'Fermer le navigateur sans enregistrer'
                ],
                correctAnswerIndexes: [0],
                explanation: 'L’assimilation des bases est cruciale avant d’aborder les modules avancés.',
                points: 20
              }
            ]
          }
        }
      ]
    };
  });

  const [activeTab, setActiveTab] = useState<'info' | 'curriculum' | 'quiz'>('curriculum');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSave = () => {
    saveCourse(formData);
    setSuccessMessage('Formation enregistrée avec succès !');
    setTimeout(() => {
      setSuccessMessage(null);
      setActiveView('instructor-dashboard');
    }, 1200);
  };

  // Module actions
  const addModule = () => {
    const newModId = `mod-${Date.now()}`;
    const newModule: Module = {
      id: newModId,
      courseId: formData.id,
      title: `Module ${formData.modules.length + 1} : Nouveau Chapitre`,
      description: 'Description des objectifs de ce module.',
      order: formData.modules.length + 1,
      lessons: [
        {
          id: `les-${Date.now()}`,
          moduleId: newModId,
          title: 'Leçon 1 : Première leçon',
          description: 'Contenu détaillé.',
          durationMinutes: 15,
          type: 'video',
          videoUrl: 'https://www.youtube.com/embed/Oe421EPjeBE',
          documentContent: '# Contenu de la leçon\nNotes explicatives et code source.',
          order: 1
        }
      ]
    };

    setFormData(prev => ({
      ...prev,
      modules: [...prev.modules, newModule]
    }));
  };

  const removeModule = (modId: string) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.filter(m => m.id !== modId)
    }));
  };

  // Lesson actions
  const addLesson = (modId: string) => {
    const newLesson: Lesson = {
      id: `les-${Date.now()}`,
      moduleId: modId,
      title: 'Nouvelle Leçon Vidéo ou Document',
      description: 'Description du sujet traité.',
      durationMinutes: 20,
      type: 'video',
      videoUrl: 'https://www.youtube.com/embed/Oe421EPjeBE',
      documentContent: '# Résumé de la leçon\nPoints clés et références.',
      order: 10
    };

    setFormData(prev => ({
      ...prev,
      modules: prev.modules.map(m =>
        m.id === modId ? { ...m, lessons: [...m.lessons, newLesson] } : m
      )
    }));
  };

  const removeLesson = (modId: string, lessonId: string) => {
    setFormData(prev => ({
      ...prev,
      modules: prev.modules.map(m =>
        m.id === modId ? { ...m, lessons: m.lessons.filter(l => l.id !== lessonId) } : m
      )
    }));
  };

  // Add question to a module's quiz
  const addQuizQuestion = (modId: string) => {
    const newQ: QuizQuestion = {
      id: `q-${Date.now()}`,
      question: 'Nouvelle question d’évaluation ?',
      options: ['Option A (Correcte)', 'Option B', 'Option C'],
      correctAnswerIndexes: [0],
      explanation: 'Explication détaillée de la réponse attendue.',
      points: 20
    };

    setFormData(prev => ({
      ...prev,
      modules: prev.modules.map(m => {
        if (m.id !== modId) return m;
        const currentQuiz = m.quiz || {
          id: `quiz-${Date.now()}`,
          courseId: prev.id,
          moduleId: modId,
          title: `Quiz de validation - ${m.title}`,
          description: 'Évaluation des connaissances du module.',
          passingScorePercentage: 70,
          questions: []
        };
        return {
          ...m,
          quiz: {
            ...currentQuiz,
            questions: [...currentQuiz.questions, newQ]
          }
        };
      })
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Control Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={() => setActiveView('instructor-dashboard')}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              title="Retour au tableau de bord"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-indigo-600 uppercase">
                  Studio de Création & Diffusion
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-xs text-slate-500">Formateur E-taalim</span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate max-w-md sm:max-w-xl">
                {formData.title || 'Sans titre'}
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            <button
              onClick={handleSave}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 transition flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer & Diffuser</span>
            </button>
          </div>
        </div>

        {/* Success Alert Banner */}
        {successMessage && (
          <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-xl flex items-center space-x-2 text-xs font-bold animate-in fade-in duration-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 bg-white rounded-2xl p-1 shadow-sm text-xs font-bold text-slate-600">
          <button
            onClick={() => setActiveTab('curriculum')}
            className={`flex-1 py-3 rounded-xl transition flex items-center justify-center space-x-2 ${
              activeTab === 'curriculum'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'hover:bg-slate-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Organisation en Modules & Leçons ({formData.modules.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('info')}
            className={`flex-1 py-3 rounded-xl transition flex items-center justify-center space-x-2 ${
              activeTab === 'info'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'hover:bg-slate-100'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Informations Générales & Couverture</span>
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex-1 py-3 rounded-xl transition flex items-center justify-center space-x-2 ${
              activeTab === 'quiz'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'hover:bg-slate-100'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Quiz & Évaluations Automatiques</span>
          </button>
        </div>

        {/* Tab 1: Curriculum & Lessons (Modules, Videos, Documents) */}
        {activeTab === 'curriculum' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Structure Pédagogique du Cours
                </h2>
                <p className="text-xs text-slate-500">
                  Découpez votre formation en modules logiques, téléversez des vidéos ou rédigez des supports documentaires.
                </p>
              </div>

              <button
                onClick={addModule}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition flex items-center space-x-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ajouter un Module</span>
              </button>
            </div>

            <div className="space-y-6">
              {formData.modules.map((mod, modIdx) => (
                <div
                  key={mod.id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center space-x-3 flex-1">
                      <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                        {modIdx + 1}
                      </span>
                      <input
                        type="text"
                        value={mod.title}
                        onChange={e => {
                          const val = e.target.value;
                          setFormData(prev => ({
                            ...prev,
                            modules: prev.modules.map(m =>
                              m.id === mod.id ? { ...m, title: val } : m
                            )
                          }));
                        }}
                        className="text-base font-bold text-slate-900 border-b border-transparent hover:border-slate-300 focus:border-indigo-600 focus:outline-none flex-1 py-1"
                        placeholder="Titre du module..."
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => addLesson(mod.id)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition flex items-center space-x-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Ajouter une leçon</span>
                      </button>

                      <button
                        onClick={() => removeModule(mod.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 transition"
                        title="Supprimer ce module"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Lessons list within this module */}
                  <div className="space-y-3 pt-2">
                    {mod.lessons.map((lesson, lIdx) => (
                      <div
                        key={lesson.id}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center space-x-2 flex-1">
                            <span className="text-xs font-bold text-slate-400">
                              #{lIdx + 1}
                            </span>

                            {/* Type selector: Video vs Document */}
                            <select
                              value={lesson.type}
                              onChange={e => {
                                const newType = e.target.value as 'video' | 'document';
                                setFormData(prev => ({
                                  ...prev,
                                  modules: prev.modules.map(m =>
                                    m.id === mod.id
                                      ? {
                                          ...m,
                                          lessons: m.lessons.map(l =>
                                            l.id === lesson.id ? { ...l, type: newType } : l
                                          )
                                        }
                                      : m
                                  )
                                }));
                              }}
                              className="text-xs font-semibold py-1 px-2 rounded-lg bg-white border border-slate-200 text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            >
                              <option value="video">Vidéo</option>
                              <option value="document">Document / PDF</option>
                            </select>

                            <input
                              type="text"
                              value={lesson.title}
                              onChange={e => {
                                const val = e.target.value;
                                setFormData(prev => ({
                                  ...prev,
                                  modules: prev.modules.map(m =>
                                    m.id === mod.id
                                      ? {
                                          ...m,
                                          lessons: m.lessons.map(l =>
                                            l.id === lesson.id ? { ...l, title: val } : l
                                          )
                                        }
                                      : m
                                  )
                                }));
                              }}
                              placeholder="Titre de la leçon..."
                              className="text-xs sm:text-sm font-bold text-slate-900 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-indigo-600 focus:outline-none flex-1 py-1"
                            />
                          </div>

                          <div className="flex items-center space-x-2 justify-end">
                            <div className="flex items-center space-x-1 text-xs text-slate-500">
                              <Clock className="w-3.5 h-3.5" />
                              <input
                                type="number"
                                value={lesson.durationMinutes}
                                onChange={e => {
                                  const val = parseInt(e.target.value) || 5;
                                  setFormData(prev => ({
                                    ...prev,
                                    modules: prev.modules.map(m =>
                                      m.id === mod.id
                                        ? {
                                            ...m,
                                            lessons: m.lessons.map(l =>
                                              l.id === lesson.id
                                                ? { ...l, durationMinutes: val }
                                                : l
                                            )
                                          }
                                        : m
                                    )
                                  }));
                                }}
                                className="w-12 text-center py-0.5 rounded border border-slate-200 bg-white text-xs font-bold text-slate-800"
                              />
                              <span>min</span>
                            </div>

                            <button
                              onClick={() => removeLesson(mod.id, lesson.id)}
                              className="p-1 text-slate-400 hover:text-rose-600 transition"
                              title="Supprimer la leçon"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Video URL or upload field */}
                        {lesson.type === 'video' ? (
                          <div className="space-y-1">
                            <label className="text-[11px] font-semibold text-slate-500 flex items-center space-x-1">
                              <Video className="w-3.5 h-3.5 text-indigo-500" />
                              <span>Lien vidéo (Embed YouTube / MP4 direct) :</span>
                            </label>
                            <input
                              type="text"
                              value={lesson.videoUrl || ''}
                              onChange={e => {
                                const val = e.target.value;
                                setFormData(prev => ({
                                  ...prev,
                                  modules: prev.modules.map(m =>
                                    m.id === mod.id
                                      ? {
                                          ...m,
                                          lessons: m.lessons.map(l =>
                                            l.id === lesson.id ? { ...l, videoUrl: val } : l
                                          )
                                        }
                                      : m
                                  )
                                }));
                              }}
                              placeholder="ex: https://www.youtube.com/embed/..."
                              className="w-full text-xs p-2 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            />
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <label className="text-[11px] font-semibold text-slate-500 flex items-center space-x-1">
                              <FileText className="w-3.5 h-3.5 text-emerald-500" />
                              <span>Contenu du document / notes de cours :</span>
                            </label>
                            <textarea
                              value={lesson.documentContent || ''}
                              onChange={e => {
                                const val = e.target.value;
                                setFormData(prev => ({
                                  ...prev,
                                  modules: prev.modules.map(m =>
                                    m.id === mod.id
                                      ? {
                                          ...m,
                                          lessons: m.lessons.map(l =>
                                            l.id === lesson.id
                                              ? { ...l, documentContent: val }
                                              : l
                                          )
                                        }
                                      : m
                                  )
                                }));
                              }}
                              rows={3}
                              placeholder="Rédigez le cours en format Markdown ou texte enrichi..."
                              className="w-full text-xs p-2 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                            ></textarea>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: General Info & Metadata */}
        {activeTab === 'info' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Titre de la Formation</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Catégorie</label>
                <select
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value="Développement Web">Développement Web</option>
                  <option value="Intelligence Artificielle">Intelligence Artificielle</option>
                  <option value="Design & UX">Design & UX</option>
                  <option value="Cybersécurité">Cybersécurité</option>
                  <option value="Gestion de Projet">Gestion de Projet</option>
                </select>
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700">Sous-titre Accrocheur</label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={e => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700">Description Complète</label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                ></textarea>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Niveau Pédagogique</label>
                <select
                  value={formData.level}
                  onChange={e => setFormData({ ...formData, level: e.target.value as any })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value="Débutant">Débutant</option>
                  <option value="Intermédiaire">Intermédiaire</option>
                  <option value="Avancé">Avancé</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Volume Horaire (Heures)</label>
                <input
                  type="number"
                  value={formData.durationHours}
                  onChange={e => setFormData({ ...formData, durationHours: parseInt(e.target.value) || 1 })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-bold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-700">URL de l'Image de Miniature</label>
                <input
                  type="text"
                  value={formData.thumbnail}
                  onChange={e => setFormData({ ...formData, thumbnail: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Quiz & Automated Grading Configuration */}
        {activeTab === 'quiz' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Configuration des Évaluations & Quiz Automatiques
                  </h3>
                  <p className="text-xs text-slate-500">
                    Définissez les questions, les options, le barème et les explications pédagogiques pour le scoring automatique.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {formData.modules.map(mod => (
                  <div
                    key={mod.id}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                      <div>
                        <span className="text-xs font-bold text-indigo-700 uppercase">
                          {mod.title}
                        </span>
                        <div className="text-xs text-slate-500">
                          {mod.quiz ? `${mod.quiz.questions.length} questions` : 'Aucun quiz configuré'}
                        </div>
                      </div>

                      <button
                        onClick={() => addQuizQuestion(mod.id)}
                        className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition flex items-center space-x-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Ajouter une question QCM</span>
                      </button>
                    </div>

                    {mod.quiz && mod.quiz.questions.map((q, qIdx) => (
                      <div
                        key={q.id}
                        className="p-4 rounded-xl bg-white border border-slate-200 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-800">
                            Question {qIdx + 1}
                          </span>
                          <span className="font-semibold text-slate-400">
                            {q.points} points
                          </span>
                        </div>

                        <input
                          type="text"
                          value={q.question}
                          onChange={e => {
                            const val = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              modules: prev.modules.map(m =>
                                m.id === mod.id && m.quiz
                                  ? {
                                      ...m,
                                      quiz: {
                                        ...m.quiz,
                                        questions: m.quiz.questions.map(item =>
                                          item.id === q.id ? { ...item, question: val } : item
                                        )
                                      }
                                    }
                                  : m
                              )
                            }));
                          }}
                          className="w-full p-2 rounded-lg border border-slate-200 font-semibold"
                        />

                        <div className="text-[11px] text-slate-500 font-bold uppercase mt-2">
                          Options de réponse (Cochez la bonne réponse) :
                        </div>

                        {q.options.map((opt, optIdx) => {
                          const isCorrect = q.correctAnswerIndexes.includes(optIdx);
                          return (
                            <div key={optIdx} className="flex items-center space-x-2">
                              <input
                                type="radio"
                                name={`q-correct-${q.id}`}
                                checked={isCorrect}
                                onChange={() => {
                                  setFormData(prev => ({
                                    ...prev,
                                    modules: prev.modules.map(m =>
                                      m.id === mod.id && m.quiz
                                        ? {
                                            ...m,
                                            quiz: {
                                              ...m.quiz,
                                              questions: m.quiz.questions.map(item =>
                                                item.id === q.id
                                                  ? { ...item, correctAnswerIndexes: [optIdx] }
                                                  : item
                                              )
                                            }
                                          }
                                        : m
                                    )
                                  }));
                                }}
                                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                              />
                              <input
                                type="text"
                                value={opt}
                                onChange={e => {
                                  const val = e.target.value;
                                  setFormData(prev => ({
                                    ...prev,
                                    modules: prev.modules.map(m =>
                                      m.id === mod.id && m.quiz
                                        ? {
                                            ...m,
                                            quiz: {
                                              ...m.quiz,
                                              questions: m.quiz.questions.map(item =>
                                                item.id === q.id
                                                  ? {
                                                      ...item,
                                                      options: item.options.map((o, i) =>
                                                        i === optIdx ? val : o
                                                      )
                                                    }
                                                  : item
                                              )
                                            }
                                          }
                                        : m
                                    )
                                  }));
                                }}
                                className={`flex-1 p-1.5 rounded-lg border text-xs ${
                                  isCorrect ? 'border-emerald-500 bg-emerald-50 font-bold text-emerald-900' : 'border-slate-200'
                                }`}
                              />
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
