import React, { useState } from 'react';
import { useLMS } from '../../context/LMSContext';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  HelpCircle,
  Award,
  RefreshCw,
  Sparkles,
  ChevronRight,
  BookOpen,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const QuizPlayer: React.FC = () => {
  const {
    courses,
    activeCourseId,
    activeQuizId,
    openClassroom,
    submitQuizAttempt,
    claimCertificate,
    setViewingCertificate,
    getCourseProgress
  } = useLMS();

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number[]>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

  const course = courses.find(c => c.id === activeCourseId);

  // Find quiz in modules or course final
  let quiz = course?.finalQuiz?.id === activeQuizId ? course.finalQuiz : undefined;
  if (!quiz && course) {
    for (const mod of course.modules) {
      if (mod.quiz?.id === activeQuizId) {
        quiz = mod.quiz;
        break;
      }
    }
  }

  if (!course || !quiz) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center">
        <p className="text-slate-600 mb-4">Quiz introuvable ou non défini.</p>
        <button
          onClick={() => openClassroom(activeCourseId || '')}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm"
        >
          Retourner au cours
        </button>
      </div>
    );
  }

  const questions = quiz.questions;
  const currentQ = questions[currentQuestionIndex];

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isSubmitted) return;

    setSelectedAnswers(prev => {
      // Single choice default (or toggle if multi choice)
      const existing = prev[questionId] || [];
      return {
        ...prev,
        [questionId]: [optionIndex] // Single choice selection for clarity
      };
    });
  };

  const calculateResults = () => {
    let earnedPoints = 0;
    let totalPoints = 0;

    questions.forEach(q => {
      totalPoints += q.points;
      const userSelected = selectedAnswers[q.id] || [];
      const isCorrect =
        userSelected.length === q.correctAnswerIndexes.length &&
        userSelected.every(idx => q.correctAnswerIndexes.includes(idx));

      if (isCorrect) {
        earnedPoints += q.points;
      }
    });

    const scorePercentage = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
    const passed = scorePercentage >= quiz.passingScorePercentage;

    return { earnedPoints, totalPoints, scorePercentage, passed };
  };

  const handleSubmit = () => {
    const results = calculateResults();
    setIsSubmitted(true);

    submitQuizAttempt(
      course.id,
      quiz.id,
      selectedAnswers,
      results.earnedPoints,
      results.totalPoints,
      results.scorePercentage,
      results.passed
    );

    if (results.passed) {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 }
      });
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setCurrentQuestionIndex(0);
  };

  const results = isSubmitted ? calculateResults() : null;
  const progress = getCourseProgress(course.id);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-3xl mx-auto">
        {/* Top Back Nav */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => openClassroom(course.id)}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Revenir à la leçon</span>
          </button>

          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
            {course.title}
          </span>
        </div>

        {/* Quiz Header Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
                <HelpCircle className="w-4 h-4" />
                <span>Évaluation Continue Automatisée</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {quiz.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {quiz.description}
              </p>
            </div>

            <div className="flex items-center space-x-4 shrink-0 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div className="text-center">
                <div className="text-xs text-slate-500">Seuil Réussite</div>
                <div className="text-base font-bold text-slate-800">
                  {quiz.passingScorePercentage}%
                </div>
              </div>
              <div className="h-6 w-px bg-slate-200"></div>
              <div className="text-center">
                <div className="text-xs text-slate-500">Questions</div>
                <div className="text-base font-bold text-slate-800">
                  {questions.length}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Screen if submitted */}
        {isSubmitted && results && (
          <div
            className={`rounded-2xl p-6 sm:p-8 mb-8 border shadow-lg transition-all ${
              results.passed
                ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-indigo-950 text-white border-emerald-500/40'
                : 'bg-white text-slate-900 border-amber-300'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center space-x-4 text-center sm:text-left">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                    results.passed
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/40'
                      : 'bg-amber-100 text-amber-600'
                  }`}
                >
                  {results.passed ? (
                    <Award className="w-9 h-9" />
                  ) : (
                    <AlertCircle className="w-9 h-9" />
                  )}
                </div>

                <div>
                  <div
                    className={`text-xs font-bold uppercase tracking-wider ${
                      results.passed ? 'text-emerald-300' : 'text-amber-600'
                    }`}
                  >
                    {results.passed ? 'Félicitations ! Évaluation Réussie' : 'Score insuffisant pour valider'}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold mt-0.5">
                    Votre Score : {results.scorePercentage}% ({results.earnedPoints}/{results.totalPoints} points)
                  </h3>
                  <p
                    className={`text-xs mt-1 ${
                      results.passed ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {results.passed
                      ? 'Vous avez démontré une excellente assimilation des concepts clés de cette formation.'
                      : `Vous devez obtenir au minimum ${quiz.passingScorePercentage}% pour valider ce module.`}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto shrink-0">
                <button
                  onClick={handleRetake}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white/10 hover:bg-white/20 text-xs font-bold transition flex items-center justify-center space-x-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Repasser le Quiz</span>
                </button>

                {results.passed && progress.isCourseCompleted && (
                  <button
                    onClick={() => {
                      if (progress.certificate) {
                        setViewingCertificate(progress.certificate);
                      } else {
                        claimCertificate(course.id);
                      }
                    }}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-md shadow-amber-900/30 transition flex items-center justify-center space-x-1.5"
                  >
                    <Award className="w-4 h-4" />
                    <span>Obtenir mon Certificat PDF</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-6">
          {questions.map((question, qIdx) => {
            const userSelected = selectedAnswers[question.id] || [];
            const isAnswered = userSelected.length > 0;
            const isCorrect =
              isSubmitted &&
              userSelected.length === question.correctAnswerIndexes.length &&
              userSelected.every(idx => question.correctAnswerIndexes.includes(idx));

            return (
              <div
                key={question.id}
                className={`bg-white rounded-2xl p-6 border transition-all ${
                  isSubmitted
                    ? isCorrect
                      ? 'border-emerald-300 ring-2 ring-emerald-100'
                      : 'border-rose-300 ring-2 ring-rose-100'
                    : 'border-slate-200'
                }`}
              >
                {/* Question Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                      {qIdx + 1}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                      {question.question}
                    </h3>
                  </div>

                  <span className="text-[11px] font-semibold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md shrink-0">
                    {question.points} pts
                  </span>
                </div>

                {/* Options List */}
                <div className="space-y-2.5">
                  {question.options.map((option, optIdx) => {
                    const isSelected = userSelected.includes(optIdx);
                    const isCorrectOption = question.correctAnswerIndexes.includes(optIdx);

                    let optionStyle = 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800';

                    if (isSubmitted) {
                      if (isCorrectOption) {
                        optionStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                      } else if (isSelected && !isCorrectOption) {
                        optionStyle = 'bg-rose-50 border-rose-400 text-rose-900 line-through';
                      }
                    } else if (isSelected) {
                      optionStyle = 'bg-indigo-50 border-indigo-500 text-indigo-900 font-semibold ring-1 ring-indigo-500';
                    }

                    return (
                      <button
                        key={optIdx}
                        disabled={isSubmitted}
                        onClick={() => handleSelectOption(question.id, optIdx)}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between ${optionStyle}`}
                      >
                        <div className="flex items-center space-x-3">
                          <span
                            className={`w-6 h-6 rounded-full border text-xs flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-indigo-600 border-indigo-600 text-white font-bold'
                                : 'border-slate-300 text-slate-500'
                            }`}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{option}</span>
                        </div>

                        {isSubmitted && isCorrectOption && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 ml-2" />
                        )}
                        {isSubmitted && isSelected && !isCorrectOption && (
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Box when submitted */}
                {isSubmitted && (
                  <div
                    className={`mt-4 p-3.5 rounded-xl text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                        : 'bg-rose-50 text-rose-900 border border-rose-200'
                    }`}
                  >
                    <div className="font-bold mb-1 flex items-center space-x-1">
                      <span>Explication pédagogique :</span>
                    </div>
                    <div>{question.explanation}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Submission Action */}
        {!isSubmitted && (
          <div className="mt-8 bg-white p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="text-xs text-slate-500">
              Questions répondues :{' '}
              <strong className="text-slate-800">
                {Object.keys(selectedAnswers).length} / {questions.length}
              </strong>
            </div>

            <button
              onClick={handleSubmit}
              disabled={Object.keys(selectedAnswers).length === 0}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <span>Valider et Calculer mon Score</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
