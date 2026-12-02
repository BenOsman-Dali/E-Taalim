import React from 'react';
import { Course } from '../../types';
import { useLMS } from '../../context/LMSContext';
import {
  Clock,
  BookOpen,
  Star,
  Users,
  Award,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const { openCourseDetail, openClassroom, getCourseProgress } = useLMS();
  const progressInfo = getCourseProgress(course.id);

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      {/* Thumbnail & Category Badges */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

        {/* Category Pill */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-md text-indigo-700 shadow-sm">
            {course.category}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-md text-white shadow-sm ${
            course.level === 'Débutant' ? 'bg-emerald-600/90' :
            course.level === 'Intermédiaire' ? 'bg-blue-600/90' : 'bg-purple-600/90'
          }`}>
            {course.level}
          </span>
        </div>

        {/* Certificate tag */}
        {course.certificateAvailable && (
          <div className="absolute top-3 right-3">
            <span className="flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/90 text-white backdrop-blur-md">
              <Award className="w-3 h-3" />
              <span>Certifiant</span>
            </span>
          </div>
        )}

        {/* Stats overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <div className="flex items-center space-x-1 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-md">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span>{course.durationHours}h de formation</span>
          </div>
          <div className="flex items-center space-x-1 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-md">
            <BookOpen className="w-3.5 h-3.5 text-indigo-300" />
            <span>{course.modules.length} modules • {totalLessons} leçons</span>
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating & Learners Count */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="font-bold text-slate-700">{course.rating.toFixed(1)}</span>
              <span>({course.reviewCount})</span>
            </div>
            <div className="flex items-center space-x-1 text-slate-500">
              <Users className="w-3.5 h-3.5" />
              <span>{course.enrolledCount.toLocaleString()} apprenants</span>
            </div>
          </div>

          {/* Title */}
          <h3
            onClick={() => openCourseDetail(course.id)}
            className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 cursor-pointer mb-2"
          >
            {course.title}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">
            {course.subtitle}
          </p>
        </div>

        <div>
          {/* Progress Bar if enrolled */}
          {progressInfo.isEnrolled && (
            <div className="mb-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <div className="flex items-center justify-between text-xs font-semibold mb-1">
                <span className="text-slate-600 flex items-center space-x-1">
                  {progressInfo.isCourseCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 inline" />
                  ) : null}
                  <span>Progression</span>
                </span>
                <span className={progressInfo.percent === 100 ? 'text-emerald-600' : 'text-indigo-600'}>
                  {progressInfo.percent}%
                </span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    progressInfo.percent === 100 ? 'bg-emerald-500' : 'bg-indigo-600'
                  }`}
                  style={{ width: `${progressInfo.percent}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Instructor & CTA */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img
                src={course.instructorAvatar}
                alt={course.instructorName}
                className="w-7 h-7 rounded-full object-cover"
              />
              <span className="text-xs font-medium text-slate-700 truncate max-w-[110px]">
                {course.instructorName}
              </span>
            </div>

            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => openCourseDetail(course.id)}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition"
              >
                Détails
              </button>
              <button
                onClick={() => openClassroom(course.id)}
                className={`flex items-center space-x-1 px-3 py-1.5 text-xs font-semibold rounded-lg transition shadow-sm ${
                  progressInfo.isEnrolled
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700'
                }`}
              >
                <span>{progressInfo.isEnrolled ? 'Reprendre' : 'Commencer'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
