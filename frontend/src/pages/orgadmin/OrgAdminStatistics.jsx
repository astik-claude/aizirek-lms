import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import OrgAdminSidebar from '../../components/OrgAdminSidebar';
import { getOrganizationById } from '../../data/organizationMockData';
import { formatPrice } from '../../data/mockData';

export default function OrgAdminStatistics() {
  const { user } = useAuth();
  const organization = user?.organizationId ? getOrganizationById(user.organizationId) : null;
  const [period, setPeriod] = useState('month');

  // Mock-данные для статистики
  const courseStats = [
    {
      id: 1,
      title: 'Введение в Python',
      instructor: 'Эрмек Бакиров',
      students: 234,
      completionRate: 78,
      averageGrade: 85,
      revenue: 1053000, // сом
      rating: 4.8,
      trend: 'up',
      trendValue: 12,
    },
    {
      id: 2,
      title: 'React и JavaScript',
      instructor: 'Гульнара Сыдыкова',
      students: 189,
      completionRate: 65,
      averageGrade: 82,
      revenue: 1417500,
      rating: 4.9,
      trend: 'up',
      trendValue: 8,
    },
    {
      id: 3,
      title: 'DevOps и облачные технологии',
      instructor: 'Бакыт Мамытов',
      students: 145,
      completionRate: 55,
      averageGrade: 79,
      revenue: 1595000,
      rating: 4.8,
      trend: 'stable',
      trendValue: 0,
    },
    {
      id: 4,
      title: 'UX/UI Дизайн',
      instructor: 'Айгерим Токтомушева',
      students: 156,
      completionRate: 82,
      averageGrade: 88,
      revenue: 858000,
      rating: 4.7,
      trend: 'up',
      trendValue: 15,
    },
    {
      id: 5,
      title: 'Data Science',
      instructor: 'Азамат Жумабеков',
      students: 312,
      completionRate: 45,
      averageGrade: 76,
      revenue: 3744000,
      rating: 4.9,
      trend: 'up',
      trendValue: 25,
    },
  ];

  const monthlyStats = {
    newStudents: 156,
    completedCourses: 89,
    totalRevenue: 8667500,
    averageGrade: 82,
    activeStudents: 523,
    certificatesIssued: 67,
  };

  const topPerformers = [
    { name: 'Айбек Турсунов', grade: 98, courses: 3, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aibek' },
    { name: 'Айжан Бекмуратова', grade: 96, courses: 2, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aizhan' },
    { name: 'Эрмек Сыдыков', grade: 95, courses: 4, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Ermek' },
    { name: 'Нургуль Асанова', grade: 94, courses: 2, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Nurgul' },
    { name: 'Гулназ Токтогулова', grade: 93, courses: 3, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Gulnaz' },
  ];

  const gradeDistribution = [
    { range: '90-100', count: 145, percentage: 28 },
    { range: '80-89', count: 198, percentage: 38 },
    { range: '70-79', count: 112, percentage: 21 },
    { range: '60-69', count: 52, percentage: 10 },
    { range: '< 60', count: 16, percentage: 3 },
  ];

  const getTrendIcon = (trend) => {
    if (trend === 'up') {
      return (
        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      );
    }
    if (trend === 'down') {
      return (
        <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      );
    }
    return (
      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
      </svg>
    );
  };

  return (
    <div className="flex min-h-screen bg-purple-50">
      <OrgAdminSidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Статистика и аналитика
              </h1>
              <p className="text-gray-600">
                Отчет об успеваемости и популярности курсов {organization?.shortName}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="week">За неделю</option>
                <option value="month">За месяц</option>
                <option value="quarter">За квартал</option>
                <option value="year">За год</option>
              </select>
              <button className="btn-primary flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Экспорт PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <p className="text-blue-100 text-xs font-medium mb-1">Новые студенты</p>
            <p className="text-2xl font-bold">{monthlyStats.newStudents}</p>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <p className="text-green-100 text-xs font-medium mb-1">Завершили курсы</p>
            <p className="text-2xl font-bold">{monthlyStats.completedCourses}</p>
          </div>
          <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
            <p className="text-purple-100 text-xs font-medium mb-1">Доход</p>
            <p className="text-2xl font-bold">{formatPrice(monthlyStats.totalRevenue)}</p>
          </div>
          <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <p className="text-orange-100 text-xs font-medium mb-1">Средний балл</p>
            <p className="text-2xl font-bold">{monthlyStats.averageGrade}</p>
          </div>
          <div className="card bg-gradient-to-br from-pink-500 to-rose-500 text-white">
            <p className="text-pink-100 text-xs font-medium mb-1">Активные</p>
            <p className="text-2xl font-bold">{monthlyStats.activeStudents}</p>
          </div>
          <div className="card bg-gradient-to-br from-indigo-500 to-violet-500 text-white">
            <p className="text-indigo-100 text-xs font-medium mb-1">Сертификаты</p>
            <p className="text-2xl font-bold">{monthlyStats.certificatesIssued}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Course Performance */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Популярность курсов</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Курс</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Студенты</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Завершаемость</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Ср. балл</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Доход</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Тренд</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {courseStats.map(course => (
                      <tr key={course.id} className="hover:bg-purple-50 transition-colors">
                        <td className="px-4 py-3">
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{course.title}</p>
                            <p className="text-xs text-gray-500">{course.instructor}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="font-semibold text-gray-900">{course.students}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col items-center">
                            <div className="w-full bg-gray-200 rounded-full h-2 max-w-[60px]">
                              <div
                                className={`h-2 rounded-full ${
                                  course.completionRate >= 70 ? 'bg-green-500' :
                                  course.completionRate >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${course.completionRate}%` }}
                              ></div>
                            </div>
                            <span className="text-xs text-gray-600 mt-1">{course.completionRate}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`font-bold ${
                            course.averageGrade >= 85 ? 'text-green-600' :
                            course.averageGrade >= 70 ? 'text-blue-600' : 'text-orange-600'
                          }`}>
                            {course.averageGrade}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="font-semibold text-gray-900 text-sm">{formatPrice(course.revenue)}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-1">
                            {getTrendIcon(course.trend)}
                            {course.trendValue > 0 && (
                              <span className={`text-xs font-medium ${
                                course.trend === 'up' ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {course.trendValue}%
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Top Performers */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Лучшие студенты</h2>
            <div className="space-y-4">
              {topPerformers.map((student, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-purple-50 transition-colors">
                  <div className="flex-shrink-0 relative">
                    <img
                      src={student.avatar}
                      alt={student.name}
                      className="w-10 h-10 rounded-full ring-2 ring-purple-100"
                    />
                    <span className={`absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                      index === 0 ? 'bg-yellow-400' :
                      index === 1 ? 'bg-gray-400' :
                      index === 2 ? 'bg-orange-400' : 'bg-purple-400'
                    }`}>
                      {index + 1}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">{student.name}</p>
                    <p className="text-xs text-gray-500">{student.courses} курсов</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-green-600">{student.grade}</span>
                    <p className="text-xs text-gray-500">балл</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Grade Distribution & Revenue Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Grade Distribution */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Распределение оценок</h2>
            <div className="space-y-4">
              {gradeDistribution.map((item, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-16 text-right">
                    <span className="text-sm font-semibold text-gray-700">{item.range}</span>
                  </div>
                  <div className="flex-1">
                    <div className="w-full bg-gray-200 rounded-full h-6">
                      <div
                        className={`h-6 rounded-full flex items-center justify-end pr-2 ${
                          index === 0 ? 'bg-green-500' :
                          index === 1 ? 'bg-blue-500' :
                          index === 2 ? 'bg-yellow-500' :
                          index === 3 ? 'bg-orange-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${item.percentage}%` }}
                      >
                        <span className="text-xs font-bold text-white">{item.count}</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-12 text-right">
                    <span className="text-sm font-medium text-gray-600">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Trend */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Динамика за месяц</h2>
            <div className="space-y-6">
              <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Регистрации студентов</span>
                  <span className="flex items-center text-green-600 text-sm font-semibold">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    +18%
                  </span>
                </div>
                <div className="flex items-end space-x-1 h-16">
                  {[35, 45, 38, 52, 48, 65, 72, 68, 78, 85, 92, 98].map((value, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-blue-400 rounded-t"
                      style={{ height: `${value}%` }}
                    ></div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Завершаемость курсов</span>
                  <span className="flex items-center text-green-600 text-sm font-semibold">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    +5%
                  </span>
                </div>
                <div className="flex items-end space-x-1 h-16">
                  {[60, 58, 65, 70, 68, 72, 75, 78, 80, 76, 82, 85].map((value, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-green-400 rounded-t"
                      style={{ height: `${value}%` }}
                    ></div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-gradient-to-br from-purple-50 to-lavender-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Доход (сом)</span>
                  <span className="flex items-center text-green-600 text-sm font-semibold">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    +22%
                  </span>
                </div>
                <div className="flex items-end space-x-1 h-16">
                  {[40, 55, 48, 62, 58, 70, 75, 82, 78, 88, 92, 100].map((value, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-purple-400 rounded-t"
                      style={{ height: `${value}%` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="card bg-gradient-to-br from-green-50 to-emerald-50">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center">
                <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-700">
                  {Math.round(courseStats.reduce((sum, c) => sum + c.completionRate, 0) / courseStats.length)}%
                </p>
                <p className="text-sm text-gray-600">Средняя завершаемость</p>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-blue-50 to-cyan-50">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-700">
                  {(courseStats.reduce((sum, c) => sum + c.rating, 0) / courseStats.length).toFixed(1)}
                </p>
                <p className="text-sm text-gray-600">Средний рейтинг курсов</p>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-purple-50 to-lavender-50">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center">
                <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-700">
                  {formatPrice(courseStats.reduce((sum, c) => sum + c.revenue, 0))}
                </p>
                <p className="text-sm text-gray-600">Общий доход</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
