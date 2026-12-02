import React from 'react';
import { LMSProvider, useLMS } from './context/LMSContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CourseCatalog } from './components/catalog/CourseCatalog';
import { CourseDetail } from './components/catalog/CourseDetail';
import { Classroom } from './components/classroom/Classroom';
import { QuizPlayer } from './components/quiz/QuizPlayer';
import { LearnerDashboard } from './components/learner/LearnerDashboard';
import { InstructorDashboard } from './components/instructor/InstructorDashboard';
import { CourseStudio } from './components/instructor/CourseStudio';
import { CertificateModal } from './components/certificate/CertificateModal';
import { AuthPage } from './components/auth/AuthPage';
import { WelcomePage } from './components/auth/WelcomePage';

const AppContent: React.FC = () => {
  const { activeView } = useLMS();

  const isStandaloneAuthView = activeView === 'auth' || activeView === 'welcome';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      {!isStandaloneAuthView && <Navbar />}

      {/* Main View Render */}
      <main className="flex-1">
        {activeView === 'catalog' && <CourseCatalog />}
        {activeView === 'course-detail' && <CourseDetail />}
        {activeView === 'classroom' && <Classroom />}
        {activeView === 'quiz' && <QuizPlayer />}
        {activeView === 'learner-dashboard' && <LearnerDashboard />}
        {activeView === 'instructor-dashboard' && <InstructorDashboard />}
        {activeView === 'course-studio' && <CourseStudio />}
        {activeView === 'auth' && <AuthPage />}
        {activeView === 'welcome' && <WelcomePage />}
      </main>

      {/* Persistent Footer (hidden during focused classroom mode and standalone auth views) */}
      {activeView !== 'classroom' && !isStandaloneAuthView && <Footer />}

      {/* Global Certificate Download & Preview Modal */}
      <CertificateModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LMSProvider>
      <AppContent />
    </LMSProvider>
  );
};

export default App;
