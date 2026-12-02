import { fetchCourses } from '../services/courses';
import { apiRequest, ApiError } from '../services/api';
import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  Course,
  LearnerProgress,
  CertificateData,
  QuizAttempt,
  Module,
  Lesson,
  AuthCredentials,
  RegisterData,
  ResourceAttachment
} from '../types';
import {
  initialCourses,
  initialInstructors,
  initialLearner,
  initialLearnerProgress
} from '../data/mockData';

export type LMSView = 
  | 'catalog'
  | 'course-detail'
  | 'classroom'
  | 'quiz'
  | 'learner-dashboard'
  | 'instructor-dashboard'
  | 'course-studio'
  | 'auth'
  | 'welcome';

export type AuthModalMode = 'login' | 'signup';

interface LMSContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  currentRole: UserRole;
  switchRole: (role: UserRole) => void;
  courses: Course[];
  instructors: User[];
  learnerProgress: Record<string, LearnerProgress>;
  
  // Authentication & Modal state
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  authModalMode: AuthModalMode;
  authModalMessage: string | null;
  openAuthModal: (mode?: AuthModalMode, message?: string) => void;
  closeAuthModal: () => void;
  login: (credentials: AuthCredentials) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  registeredUsers: User[];
  
  // Navigation & Active States
  activeView: LMSView;
  setActiveView: (view: LMSView) => void;
  activeCourseId: string | null;
  activeLessonId: string | null;
  activeQuizId: string | null;
  editingCourseId: string | null;
  viewingCertificate: CertificateData | null;
  setViewingCertificate: (data: CertificateData | null) => void;

  // Actions
  openCourseDetail: (courseId: string) => void;
  openClassroom: (courseId: string, lessonId?: string) => void;
  openQuiz: (courseId: string, quizId: string) => void;
  openCourseStudio: (courseId?: string) => void;
  enrollInCourse: (courseId: string) => void;
  markLessonComplete: (courseId: string, lessonId: string) => void;
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  submitQuizAttempt: (
    courseId: string,
    quizId: string,
    userAnswers: Record<string, number[]>,
    earnedPoints: number,
    totalPoints: number,
    scorePercentage: number,
    passed: boolean
  ) => void;
  claimCertificate: (courseId: string) => CertificateData;
  saveCourse: (course: Course) => void;
  deleteCourse: (courseId: string) => void;
  addModuleResource: (courseId: string, moduleId: string, resource: ResourceAttachment) => void;
  removeModuleResource: (courseId: string, moduleId: string, resourceId: string) => void;
  addLessonResource: (courseId: string, lessonId: string, resource: ResourceAttachment) => void;
  removeLessonResource: (courseId: string, lessonId: string, resourceId: string) => void;
  getCourseProgress: (courseId: string) => {
    percent: number;
    completedCount: number;
    totalCount: number;
    isCourseCompleted: boolean;
    hasPassedAllQuizzes: boolean;
    certificate?: CertificateData;
    isEnrolled: boolean;
  };
}

const LMSContext = createContext<LMSContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_COURSES = 'etaalim_courses_v5';
const LOCAL_STORAGE_KEY_PROGRESS = 'etaalim_progress_v1';
const LOCAL_STORAGE_KEY_ROLE = 'etaalim_active_role_v1';
const LOCAL_STORAGE_KEY_USERS = 'etaalim_registered_users_v1';
const LOCAL_STORAGE_KEY_CURRENT_USER = 'etaalim_current_user_v1';
const LOCAL_STORAGE_KEY_IS_AUTH = 'etaalim_is_auth_v2';

const defaultPreloadedUsers: User[] = [
  {
    ...initialLearner,
    password: 'password123'
  },
  ...initialInstructors.map(inst => ({
    ...inst,
    password: 'password123'
  }))
];

export const LMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Registered users repository (synced with LocalStorage)
  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_USERS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed reading users from storage:', e);
    }
    return defaultPreloadedUsers;
  });

  // Authentication status
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_IS_AUTH);
      if (saved !== null) {
        return saved === 'true';
      }
    } catch (e) {
      console.error('Failed reading auth state from storage:', e);
    }
    return false;
  });

  // Current logged in user
  const [currentUser, setCurrentUser] = useState<User>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_CURRENT_USER);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed reading current user from storage:', e);
    }
    const savedRole = localStorage.getItem(LOCAL_STORAGE_KEY_ROLE);
    return savedRole === 'instructor' ? initialInstructors[0] : initialLearner;
  });

  // Active role
  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    return currentUser.role || 'learner';
  });

  // Auth modal state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');
  const [authModalMessage, setAuthModalMessage] = useState<string | null>(null);

  // Courses collection
    // Courses collection — chargées depuis le backend
  const [courses, setCourses] = useState<Course[]>(initialCourses);

useEffect(() => {
  fetchCourses()
    .then(apiCourses => {
      if (apiCourses.length > 0) {
        setCourses(apiCourses);
      }
    })
    .catch(err => {
      console.error('Backend unavailable; displaying demo courses:', err);
    });
}, []);

  // Instructors list
  const [instructors, setInstructors] = useState<User[]>(initialInstructors);

  // Learner Progress map
  const [learnerProgress, setLearnerProgress] = useState<Record<string, LearnerProgress>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PROGRESS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed reading progress from storage:', e);
    }
    return initialLearnerProgress;
  });

  // Navigation state
  const [activeView, setActiveView] = useState<LMSView>(() => (isAuthenticated ? 'catalog' : 'auth'));
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [viewingCertificate, setViewingCertificate] = useState<CertificateData | null>(null);

  // Sync states to LocalStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_USERS, JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_IS_AUTH, String(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_CURRENT_USER, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_COURSES, JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PROGRESS, JSON.stringify(learnerProgress));
  }, [learnerProgress]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_ROLE, currentRole);
  }, [currentRole]);

  // Auth actions
  const openAuthModal = (mode: AuthModalMode = 'login', message?: string) => {
    setAuthModalMode(mode);
    setAuthModalMessage(message || null);
    setIsAuthModalOpen(false);
    setActiveView('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthModalMessage(null);
    if (activeView === 'auth') {
      setActiveView('catalog');
    }
  };

    const login = async (credentials: AuthCredentials) => {
    try {
      const response = await apiRequest<{
        token: string;
        userId: string;
        firstName: string;
        lastName: string;
        role: string;
      }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password,
        }),
      });

      localStorage.setItem('etaalim_token', response.token);

      const user: User = {
        id: response.userId,
        name: `${response.firstName} ${response.lastName}`,
        email: credentials.email,
        role: response.role === 'TRAINER' ? 'instructor' : 'learner',
        avatar: '',
      };

      setCurrentUser(user);
      setCurrentRole(user.role);
      setIsAuthenticated(true);
      closeAuthModal();

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof ApiError ? error.message : 'Erreur de connexion',
      };
    }
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; error?: string }> => {
    const [firstName, ...rest] = data.name.trim().split(' ');
    const lastName = rest.join(' ') || firstName;

    try {
      const response = await apiRequest<{
        token: string;
        userId: string;
        firstName: string;
        lastName: string;
        role: string;
      }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          firstName,
          lastName,
          email: data.email,
          password: data.password,
          role: data.role === 'instructor' ? 'TRAINER' : 'LEARNER',
        }),
      });

      localStorage.setItem('etaalim_token', response.token);

      const newUser: User = {
        id: response.userId,
        name: `${response.firstName} ${response.lastName}`,
        email: data.email,
        role: response.role === 'TRAINER' ? 'instructor' : 'learner',
        title: data.title,
        bio: data.bio,
        avatar: '',
      };

      setCurrentUser(newUser);
      setCurrentRole(newUser.role);
      setIsAuthenticated(true);
      closeAuthModal();
      setActiveView(newUser.role === 'instructor' ? 'instructor-dashboard' : 'catalog');

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof ApiError ? error.message : "Erreur lors de l'inscription",
      };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('etaalim_token');
    const defaultUser = initialLearner;
    setCurrentUser(defaultUser);
    setCurrentRole('learner');
    localStorage.removeItem(LOCAL_STORAGE_KEY_CURRENT_USER);
    localStorage.setItem(LOCAL_STORAGE_KEY_IS_AUTH, 'false');
    setActiveView('catalog');
  };

  // Switch role between learner and instructor
  const switchRole = (newRole: UserRole) => {
    setCurrentRole(newRole);
    if (newRole === 'learner') {
      // Find a learner user or fallback to initialLearner
      const learnerUser = registeredUsers.find(u => u.role === 'learner') || initialLearner;
      setCurrentUser(learnerUser);
      setActiveView('catalog');
    } else {
      const instructorUser = registeredUsers.find(u => u.role === 'instructor') || initialInstructors[0];
      setCurrentUser(instructorUser);
      setActiveView('instructor-dashboard');
    }
  };

  const openCourseDetail = (courseId: string) => {
    setActiveCourseId(courseId);
    setActiveView('course-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openClassroom = (courseId: string, lessonId?: string) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    // Auto-enroll if not yet enrolled
    if (!learnerProgress[courseId]) {
      enrollInCourse(courseId);
    }

    setActiveCourseId(courseId);

    // Pick specified lesson or last active or first lesson
    let targetLessonId = lessonId;
    if (!targetLessonId) {
      const progress = learnerProgress[courseId];
      if (progress?.lastActiveLessonId) {
        targetLessonId = progress.lastActiveLessonId;
      } else {
        const firstModule = course.modules[0];
        targetLessonId = firstModule?.lessons[0]?.id;
      }
    }

    setActiveLessonId(targetLessonId || null);
    setActiveView('classroom');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openQuiz = (courseId: string, quizId: string) => {
    setActiveCourseId(courseId);
    setActiveQuizId(quizId);
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCourseStudio = (courseId?: string) => {
    setEditingCourseId(courseId || null);
    setActiveView('course-studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const enrollInCourse = (courseId: string) => {
    setLearnerProgress(prev => {
      if (prev[courseId]) return prev;
      return {
        ...prev,
        [courseId]: {
          courseId,
          enrolledAt: new Date().toISOString(),
          completedLessonIds: [],
          quizAttempts: {}
        }
      };
    });

    // Update course enrolledCount
    setCourses(prev =>
      prev.map(c => (c.id === courseId ? { ...c, enrolledCount: c.enrolledCount + 1 } : c))
    );
  };

  const markLessonComplete = (courseId: string, lessonId: string) => {
    setLearnerProgress(prev => {
      const current = prev[courseId] || {
        courseId,
        enrolledAt: new Date().toISOString(),
        completedLessonIds: [],
        quizAttempts: {}
      };

      if (current.completedLessonIds.includes(lessonId)) {
        return {
          ...prev,
          [courseId]: {
            ...current,
            lastActiveLessonId: lessonId
          }
        };
      }

      const updated = {
        ...current,
        completedLessonIds: [...current.completedLessonIds, lessonId],
        lastActiveLessonId: lessonId
      };

      return {
        ...prev,
        [courseId]: updated
      };
    });
  };

  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    setLearnerProgress(prev => {
      const current = prev[courseId] || {
        courseId,
        enrolledAt: new Date().toISOString(),
        completedLessonIds: [],
        quizAttempts: {}
      };

      const isCompleted = current.completedLessonIds.includes(lessonId);
      const updatedList = isCompleted
        ? current.completedLessonIds.filter(id => id !== lessonId)
        : [...current.completedLessonIds, lessonId];

      return {
        ...prev,
        [courseId]: {
          ...current,
          completedLessonIds: updatedList,
          lastActiveLessonId: lessonId
        }
      };
    });
  };

  const submitQuizAttempt = (
    courseId: string,
    quizId: string,
    userAnswers: Record<string, number[]>,
    earnedPoints: number,
    totalPoints: number,
    scorePercentage: number,
    passed: boolean
  ) => {
    const attempt: QuizAttempt = {
      quizId,
      attemptDate: new Date().toISOString(),
      scorePercentage,
      totalPoints,
      earnedPoints,
      passed,
      userAnswers
    };

    setLearnerProgress(prev => {
      const current = prev[courseId] || {
        courseId,
        enrolledAt: new Date().toISOString(),
        completedLessonIds: [],
        quizAttempts: {}
      };

      return {
        ...prev,
        [courseId]: {
          ...current,
          quizAttempts: {
            ...current.quizAttempts,
            [quizId]: attempt
          }
        }
      };
    });
  };

  const claimCertificate = (courseId: string): CertificateData => {
    const course = courses.find(c => c.id === courseId);
    if (!course) throw new Error('Course not found');

    const progress = learnerProgress[courseId];
    
    // Calculate average score on quizzes
    const attempts = Object.values(progress?.quizAttempts || {});
    const averageScore = attempts.length > 0
      ? Math.round(attempts.reduce((acc, curr) => acc + curr.scorePercentage, 0) / attempts.length)
      : 95;

    const certId = `CERT-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    const verification = `ETAALIM-${course.id.toUpperCase().slice(0, 4)}-${Math.floor(100000 + Math.random() * 900000)}`;

    const certData: CertificateData = {
      certificateId: certId,
      verificationCode: verification,
      learnerId: currentUser.id,
      learnerName: currentUser.name,
      courseId: course.id,
      courseTitle: course.title,
      instructorName: course.instructorName,
      issueDate: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      gradePercentage: averageScore,
      hoursCompleted: course.durationHours
    };

    setLearnerProgress(prev => ({
      ...prev,
      [courseId]: {
        ...prev[courseId],
        certificate: certData,
        completedAt: new Date().toISOString()
      }
    }));

    setViewingCertificate(certData);
    return certData;
  };

  const getCourseProgress = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    const progress = learnerProgress[courseId];

    if (!course) {
      return {
        percent: 0,
        completedCount: 0,
        totalCount: 0,
        isCourseCompleted: false,
        hasPassedAllQuizzes: false,
        isEnrolled: false
      };
    }

    const allLessons = course.modules.flatMap(m => m.lessons);
    const totalCount = allLessons.length;
    const completedCount = progress?.completedLessonIds.length || 0;

    // Check module quizzes and final quiz
    const quizzes = course.modules.map(m => m.quiz).filter(Boolean);
    if (course.finalQuiz) quizzes.push(course.finalQuiz);

    const hasPassedAllQuizzes = quizzes.length === 0 || quizzes.every(q => {
      const attempt = progress?.quizAttempts[q!.id];
      return attempt && attempt.passed;
    });

    const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    const isCourseCompleted = percent === 100 && hasPassedAllQuizzes;

    return {
      percent,
      completedCount,
      totalCount,
      isCourseCompleted,
      hasPassedAllQuizzes,
      certificate: progress?.certificate,
      isEnrolled: !!progress
    };
  };

  const saveCourse = (updatedCourse: Course) => {
    setCourses(prev => {
      const exists = prev.some(c => c.id === updatedCourse.id);
      if (exists) {
        return prev.map(c => (c.id === updatedCourse.id ? updatedCourse : c));
      }
      return [updatedCourse, ...prev];
    });
  };

  const deleteCourse = (courseId: string) => {
    setCourses(prev => prev.filter(c => c.id !== courseId));
  };

  // Add a resource file to a module (shared across all lessons in that module)
  const addModuleResource = (courseId: string, moduleId: string, resource: ResourceAttachment) => {
    setCourses(prev =>
      prev.map(c => {
        if (c.id !== courseId) return c;
        return {
          ...c,
          modules: c.modules.map(m => {
            if (m.id !== moduleId) return m;
            return {
              ...m,
              resources: m.resources ? [...m.resources, resource] : [resource]
            };
          })
        };
      })
    );
  };

  // Remove a resource from a module
  const removeModuleResource = (courseId: string, moduleId: string, resourceId: string) => {
    setCourses(prev =>
      prev.map(c => {
        if (c.id !== courseId) return c;
        return {
          ...c,
          modules: c.modules.map(m => {
            if (m.id !== moduleId) return m;
            return {
              ...m,
              resources: (m.resources || []).filter(r => r.id !== resourceId)
            };
          })
        };
      })
    );
  };

  // Add a resource file to a specific lesson
  const addLessonResource = (courseId: string, lessonId: string, resource: ResourceAttachment) => {
    setCourses(prev =>
      prev.map(c => {
        if (c.id !== courseId) return c;
        return {
          ...c,
          modules: c.modules.map(m => ({
            ...m,
            lessons: m.lessons.map(l => {
              if (l.id !== lessonId) return l;
              return {
                ...l,
                resources: l.resources ? [...l.resources, resource] : [resource]
              };
            })
          }))
        };
      })
    );
  };

  // Remove a resource from a specific lesson
  const removeLessonResource = (courseId: string, lessonId: string, resourceId: string) => {
    setCourses(prev =>
      prev.map(c => {
        if (c.id !== courseId) return c;
        return {
          ...c,
          modules: c.modules.map(m => ({
            ...m,
            lessons: m.lessons.map(l => {
              if (l.id !== lessonId) return l;
              return {
                ...l,
                resources: (l.resources || []).filter(r => r.id !== resourceId)
              };
            })
          }))
        };
      })
    );
  };

  return (
    <LMSContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        currentRole,
        switchRole,
        courses,
        instructors,
        learnerProgress,
        isAuthenticated,
        isAuthModalOpen,
        authModalMode,
        authModalMessage,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
        registeredUsers,
        activeView,
        setActiveView,
        activeCourseId,
        activeLessonId,
        activeQuizId,
        editingCourseId,
        viewingCertificate,
        setViewingCertificate,
        openCourseDetail,
        openClassroom,
        openQuiz,
        openCourseStudio,
        enrollInCourse,
        markLessonComplete,
        toggleLessonComplete,
        submitQuizAttempt,
        claimCertificate,
        saveCourse,
        deleteCourse,
        addModuleResource,
        removeModuleResource,
        addLessonResource,
        removeLessonResource,
        getCourseProgress
      }}
    >
      {children}
    </LMSContext.Provider>
  );
};

export const useLMS = (): LMSContextType => {
  const context = useContext(LMSContext);
  if (!context) {
    throw new Error('useLMS must be used within an LMSProvider');
  }
  return context;
};
