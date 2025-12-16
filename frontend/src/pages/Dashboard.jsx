import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { coursesAPI, assignmentsAPI } from '../services/api';
import CourseCard from '../components/CourseCard';
import AssignmentCard from '../components/AssignmentCard';
import Sidebar from '../components/Sidebar';

export default function Dashboard() {
  const { user } = useAuth();

  // Перенаправление для преподавателей и админов
  if (user?.role === 'teacher') {
    return <Navigate to="/teacher" replace />;
  }
  if (user?.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }
  if (user?.role === 'org_admin') {
    return <Navigate to="/org-admin" replace />;
  }
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    coursesEnrolled: 0,
    coursesCompleted: 0,
    averageGrade: 0,
    currentStreak: 7
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch enrolled courses
        const enrollments = await coursesAPI.getMyCourses();
        const enrolledCourses = enrollments.map(e => ({
          ...e.course,
          progress: e.progress
        }));
        setCourses(enrolledCourses);

        // Calculate stats
        const completed = enrolledCourses.filter(c => c.progress === 100).length;
        setStats(prev => ({
          ...prev,
          coursesEnrolled: enrolledCourses.length,
          coursesCompleted: completed
        }));

        // Fetch grades for average
        try {
          const grades = await assignmentsAPI.getGrades();
          if (grades.length > 0) {
            const avg = grades.reduce((sum, g) => sum + g.averageScore, 0) / grades.length;
            setStats(prev => ({ ...prev, averageGrade: Math.round(avg) }));
          }
        } catch (e) {
          // Ignore if no grades
        }

        // Fetch assignments
        try {
          const allAssignments = await assignmentsAPI.getAll();
          setAssignments(allAssignments.slice(0, 5));
        } catch (e) {
          // Ignore if no assignments
        }

      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-purple-50">
        <Sidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Загрузка...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Добро пожаловать, {user?.name?.split(' ')[0] || 'Студент'}! 👋
          </h1>
          <p className="text-gray-600">Продолжайте свое обучение и достигайте новых высот</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Всего курсов</p>
                <p className="text-3xl font-bold">{stats.coursesEnrolled}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">Завершено</p>
                <p className="text-3xl font-bold">{stats.coursesCompleted}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">Средний балл</p>
                <p className="text-3xl font-bold">{stats.averageGrade}%</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium mb-1">Серия дней</p>
                <p className="text-3xl font-bold">{stats.currentStreak}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Courses */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Мои курсы</h2>
                <a href="/courses" className="text-purple-600 hover:text-purple-700 font-semibold text-sm flex items-center space-x-1">
                  <span>Все курсы</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
              {courses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.slice(0, 4).map(course => (
                    <CourseCard key={course._id || course.id} course={course} />
                  ))}
                </div>
              ) : (
                <div className="card text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Нет активных курсов</h3>
                  <p className="text-gray-500 mb-4">Запишитесь на курсы, чтобы начать обучение</p>
                  <a href="/courses" className="btn-primary inline-block">Посмотреть курсы</a>
                </div>
              )}
            </section>

            {/* Assignments */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Ближайшие задания</h2>
              </div>
              {assignments.length > 0 ? (
                <div className="space-y-4">
                  {assignments.slice(0, 3).map(assignment => (
                    <AssignmentCard key={assignment._id || assignment.id} assignment={assignment} />
                  ))}
                </div>
              ) : (
                <div className="card text-center py-8">
                  <p className="text-gray-500">Нет активных заданий</p>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar Content */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Быстрые действия</h3>
              <div className="space-y-3">
                <a href="/courses" className="flex items-center space-x-3 p-3 hover:bg-purple-50 rounded-xl transition-colors">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-700">Найти новый курс</span>
                </a>
                <a href="/grades" className="flex items-center space-x-3 p-3 hover:bg-purple-50 rounded-xl transition-colors">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-700">Посмотреть оценки</span>
                </a>
                <a href="/profile" className="flex items-center space-x-3 p-3 hover:bg-purple-50 rounded-xl transition-colors">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-700">Редактировать профиль</span>
                </a>
              </div>
            </div>

            {/* Progress Summary */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Прогресс обучения</h3>
              {courses.length > 0 ? (
                <div className="space-y-4">
                  {courses.slice(0, 3).map(course => (
                    <div key={course._id || course.id}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700 truncate">{course.title}</span>
                        <span className="text-purple-600 font-medium">{course.progress || 0}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-lavender-500 h-2 rounded-full transition-all"
                          style={{ width: `${course.progress || 0}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Запишитесь на курсы для отслеживания прогресса</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
