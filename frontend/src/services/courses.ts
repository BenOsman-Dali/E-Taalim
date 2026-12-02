import { apiRequest } from './api';
import { Course, Module, Lesson, LessonType } from '../types';

interface BackendLessonDetail {
  id: string;
  title: string;
  type: 'VIDEO' | 'DOCUMENT' | 'TEXT';
  contentUrl: string | null;
  textContent: string | null;
  durationMinutes: number | null;
  position: number;
}

interface BackendModuleDetail {
  id: string;
  title: string;
  position: number;
  lessons: BackendLessonDetail[];
}

interface BackendQuizSummary {
  id: string;
  title: string;
  passingScore: number;
}

interface BackendCourseDetail {
  id: string;
  title: string;
  subtitle: string | null;
  description: string;
  category: string | null;
  level: string | null;
  language: string | null;
  thumbnailUrl: string | null;
  durationHours: number | null;
  certificateAvailable: boolean;
  learningOutcomes: string[];
  prerequisites: string[];
  instructorId: string | null;
  instructorName: string;
  enrolledCount: number;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  createdAt: string;
  modules: BackendModuleDetail[];
  quizzes: BackendQuizSummary[];
}

function mapLessonType(type: string): LessonType {
  if (type === 'VIDEO') return 'video';
  if (type === 'TEXT') return 'interactive';
  return 'document';
}

function mapLesson(l: BackendLessonDetail, moduleId: string): Lesson {
  return {
    id: l.id,
    moduleId,
    title: l.title,
    description: '',
    durationMinutes: l.durationMinutes ?? 0,
    type: mapLessonType(l.type),
    videoUrl: l.type === 'VIDEO' ? l.contentUrl ?? undefined : undefined,
    documentUrl: l.type === 'DOCUMENT' ? l.contentUrl ?? undefined : undefined,
    documentContent: l.type === 'TEXT' ? l.textContent ?? undefined : undefined,
    order: l.position,
  };
}

function mapModule(m: BackendModuleDetail, courseId: string): Module {
  return {
    id: m.id,
    courseId,
    title: m.title,
    description: '',
    order: m.position,
    lessons: m.lessons.map(l => mapLesson(l, m.id)),
    // Le backend ne distingue pas encore un quiz par module — non câblé pour l'instant
    quiz: undefined,
  };
}

export function mapBackendCourse(c: BackendCourseDetail): Course {
  return {
    id: c.id,
    title: c.title,
    subtitle: c.subtitle || '',
    description: c.description,
    category: (c.category as Course['category']) || 'Développement Web',
    level: (c.level as Course['level']) || 'Débutant',
    language: c.language || 'Français',
    thumbnail: c.thumbnailUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    instructorId: c.instructorId || '',
    instructorName: c.instructorName,
    instructorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    instructorTitle: 'Formateur E-taalim',
    durationHours: c.durationHours ?? 0,
    rating: 4.8, // pas de système d'avis côté backend pour l'instant
    reviewCount: 0,
    enrolledCount: c.enrolledCount,
    modules: c.modules.map(m => mapModule(m, c.id)),
    finalQuiz: undefined, // à câbler avec le système de quiz plus tard
    learningOutcomes: c.learningOutcomes || [],
    prerequisites: c.prerequisites || [],
    certificateAvailable: c.certificateAvailable,
    isPublished: c.status === 'PUBLISHED',
    createdAt: c.createdAt,
  };
}

export async function fetchCourses(): Promise<Course[]> {
  const data = await apiRequest<BackendCourseDetail[]>('/courses');
  return data.map(mapBackendCourse);
}

export async function fetchCourseById(id: string): Promise<Course> {
  const data = await apiRequest<BackendCourseDetail>(`/courses/${id}`);
  return mapBackendCourse(data);
}