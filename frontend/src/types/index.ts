export type UserRole = 'learner' | 'instructor';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  title?: string;
  bio?: string;
  password?: string;
  token?: string;
}

export interface AuthCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  title?: string;
  bio?: string;
}

export type LessonType = 'video' | 'document' | 'interactive';

export interface ResourceAttachment {
  id: string;
  name: string;
  size: string;
  type: string;
  url: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  durationMinutes: number;
  type: LessonType;
  videoUrl?: string; // YouTube embed, MP4 URL, etc.
  documentUrl?: string;
  documentContent?: string; // Markdown or rich text explanation
  resources?: ResourceAttachment[];
  order: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndexes: number[]; // can be single or multi choice
  explanation: string;
  points: number;
}

export interface Quiz {
  id: string;
  moduleId?: string;
  courseId: string;
  title: string;
  description: string;
  passingScorePercentage: number; // e.g. 70
  timeLimitMinutes?: number;
  questions: QuizQuestion[];
}

export interface Module {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  quiz?: Quiz;
  resources?: ResourceAttachment[]; // Module-level shared resources
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'Développement Web' | 'Intelligence Artificielle' | 'Data Science' | 'Design & UX' | 'Gestion de Projet' | 'Cybersécurité' | 'Marketing Digital' | 'Finance & Comptabilité';
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  language: string;
  thumbnail: string;
  instructorId: string;
  instructorName: string;
  instructorAvatar: string;
  instructorTitle: string;
  durationHours: number;
  rating: number;
  reviewCount: number;
  enrolledCount: number;
  modules: Module[];
  finalQuiz?: Quiz;
  learningOutcomes: string[];
  prerequisites: string[];
  certificateAvailable: boolean;
  isPublished: boolean;
  createdAt: string;
}

export interface QuizAttempt {
  quizId: string;
  attemptDate: string;
  scorePercentage: number;
  totalPoints: number;
  earnedPoints: number;
  passed: boolean;
  userAnswers: Record<string, number[]>; // questionId -> selected options
}

export interface CertificateData {
  certificateId: string;
  verificationCode: string;
  learnerId: string;
  learnerName: string;
  courseId: string;
  courseTitle: string;
  instructorName: string;
  issueDate: string;
  gradePercentage: number;
  hoursCompleted: number;
}

export interface LearnerProgress {
  courseId: string;
  enrolledAt: string;
  completedLessonIds: string[];
  quizAttempts: Record<string, QuizAttempt>; // quizId -> latest/best attempt
  certificate?: CertificateData;
  lastActiveLessonId?: string;
  completedAt?: string;
}

export interface LMSStats {
  totalCourses: number;
  totalLearners: number;
  completionRate: number;
  certificatesIssued: number;
}
