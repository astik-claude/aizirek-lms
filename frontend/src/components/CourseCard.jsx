import { Link } from 'react-router-dom';

const LEVELS = {
  beginner: 'Начальный',
  intermediate: 'Средний',
  advanced: 'Продвинутый'
};

export default function CourseCard({ course }) {
  const courseId = course._id || course.id;
  const instructorName = course.instructor?.name || course.instructorName || course.instructor || 'Преподаватель';
  const instructorAvatar = course.instructor?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(instructorName)}&background=7c3aed&color=fff`;
  const level = LEVELS[course.level] || course.level || 'Начальный';
  const studentsCount = course.studentsCount || course.students || 0;
  const lessonsCount = course.lessonsCount || course.lessons?.length || course.lessons || 0;

  return (
    <Link to={`/courses/${courseId}`} className="card group cursor-pointer overflow-hidden">
      {/* Course Image */}
      <div className="relative h-48 -m-6 mb-4 overflow-hidden rounded-t-2xl">
        <img
          src={course.image || 'https://picsum.photos/400/300'}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-purple-600">
            {level}
          </span>
        </div>
        {course.progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
            <div className="w-full bg-white/30 rounded-full h-1.5">
              <div
                className="bg-white h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
            <p className="text-white text-xs mt-1 font-medium">{course.progress}% завершено</p>
          </div>
        )}
      </div>

      {/* Course Info */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
            {course.category || 'Курс'}
          </span>
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
            <span className="text-sm font-semibold text-gray-700">{course.rating || 0}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2">
          {course.title}
        </h3>

        <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>

        <div className="flex items-center space-x-2 pt-2">
          <img
            src={instructorAvatar}
            alt={instructorName}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-sm text-gray-600">{instructorName}</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span>{studentsCount}</span>
            </div>
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{course.duration || 'N/A'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>{lessonsCount}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
