import { Link } from 'react-router-dom';
import { teacherCourses, pendingSubmissions, recentStudentActivity, teacherStats, upcomingClasses } from '../data/teacherMockData';
import Sidebar from '../components/Sidebar';

export default function TeacherDashboard() {
  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Панель преподавателя 👨‍🏫
          </h1>
          <p className="text-gray-600">Управляйте своими курсами и взаимодействуйте со студентами</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">Всего студентов</p>
                <p className="text-3xl font-bold">{teacherStats.totalStudents}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Активных курсов</p>
                <p className="text-3xl font-bold">{teacherStats.activeCourses}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium mb-1">Ожидает проверки</p>
                <p className="text-3xl font-bold">{teacherStats.pendingGrading}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-yellow-400 to-orange-400 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm font-medium mb-1">Средний рейтинг</p>
                <div className="flex items-center space-x-1">
                  <p className="text-3xl font-bold">{teacherStats.averageRating}</p>
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                </div>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* My Courses */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Мои курсы</h2>
                <Link to="/teacher/courses/create" className="btn-primary flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Создать курс</span>
                </Link>
              </div>

              <div className="space-y-4">
                {teacherCourses.map(course => (
                  <div key={course.id} className="card hover:border-2 hover:border-purple-200 transition-all">
                    <div className="flex items-start space-x-4">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-32 h-24 object-cover rounded-xl"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">{course.title}</h3>
                            <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                              {course.category}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4 mt-4">
                          <div className="text-center p-3 bg-blue-50 rounded-xl">
                            <p className="text-2xl font-bold text-blue-600">{course.students}</p>
                            <p className="text-xs text-gray-600">Студентов</p>
                          </div>
                          <div className="text-center p-3 bg-purple-50 rounded-xl">
                            <p className="text-2xl font-bold text-purple-600">{course.activeAssignments}</p>
                            <p className="text-xs text-gray-600">Заданий</p>
                          </div>
                          <div className="text-center p-3 bg-orange-50 rounded-xl">
                            <p className="text-2xl font-bold text-orange-600">{course.pendingGrading}</p>
                            <p className="text-xs text-gray-600">На проверке</p>
                          </div>
                          <div className="text-center p-3 bg-green-50 rounded-xl">
                            <p className="text-2xl font-bold text-green-600">{course.averageGrade}%</p>
                            <p className="text-xs text-gray-600">Ср. оценка</p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex-1 mr-4">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-gray-600">Прогресс группы</span>
                              <span className="font-semibold text-purple-600">{course.completion}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-purple-500 to-lavender-500 h-2 rounded-full"
                                style={{ width: `${course.completion}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Link to={`/courses/${course.id}`} className="btn-secondary">
                              Просмотр
                            </Link>
                            <Link to={`/teacher/courses/${course.id}/edit`} className="btn-primary">
                              Редактировать
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Pending Submissions */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Ожидают проверки</h2>
                <div className="flex gap-3">
                  <Link to="/teacher/assignments/create" className="btn-secondary flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Создать задание</span>
                  </Link>
                  <Link to="/teacher/quiz/create" className="btn-primary flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                    <span>Создать тест</span>
                  </Link>
                </div>
              </div>

              <div className="space-y-3">
                {pendingSubmissions.map(submission => (
                  <div key={submission.id} className="card hover:border-2 hover:border-purple-200 transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <img
                          src={submission.studentAvatar}
                          alt={submission.studentName}
                          className="w-12 h-12 rounded-full ring-2 ring-purple-200"
                        />
                        <div>
                          <p className="font-semibold text-gray-900">{submission.studentName}</p>
                          <p className="text-sm text-gray-600">{submission.assignment}</p>
                          <div className="flex items-center space-x-3 mt-1">
                            <span className="text-xs text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                              {submission.course}
                            </span>
                            <span className="text-xs text-gray-500">{submission.submittedAt}</span>
                          </div>
                        </div>
                      </div>
                      <Link to={`/teacher/grading/${submission.assignmentId}`} className="btn-primary">
                        Проверить
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Classes */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Предстоящие занятия</h3>
              <div className="space-y-3">
                {upcomingClasses.map(cls => (
                  <div key={cls.id} className="p-3 bg-gradient-to-r from-purple-50 to-lavender-50 rounded-xl">
                    <p className="font-semibold text-gray-900 text-sm mb-1">{cls.title}</p>
                    <p className="text-xs text-gray-600 mb-2">{cls.course}</p>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>{new Date(cls.date).toLocaleDateString('ru-RU')}</span>
                      </div>
                      <span className="text-purple-600 font-semibold">{cls.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Активность студентов</h3>
              <div className="space-y-4">
                {recentStudentActivity.map(activity => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <img
                      src={activity.avatar}
                      alt={activity.student}
                      className="w-10 h-10 rounded-full ring-2 ring-purple-100"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{activity.student}</p>
                      <p className="text-xs text-gray-600">{activity.action}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
