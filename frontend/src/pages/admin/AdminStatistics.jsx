import { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { organizations, getOrganizationsStats } from '../../data/organizationMockData';
import { allCourses } from '../../data/courseDetailMockData';
import { institutionStats } from '../../data/adminMockData';

export default function AdminStatistics() {
  const [period, setPeriod] = useState('month');
  const orgStats = getOrganizationsStats();

  // Моковые данные для графиков
  const monthlyData = [
    { month: 'Янв', users: 120, courses: 5, revenue: 450000 },
    { month: 'Фев', users: 180, courses: 8, revenue: 680000 },
    { month: 'Мар', users: 250, courses: 12, revenue: 920000 },
    { month: 'Апр', users: 310, courses: 15, revenue: 1150000 },
    { month: 'Май', users: 420, courses: 18, revenue: 1380000 },
    { month: 'Июн', users: 380, courses: 14, revenue: 1250000 },
    { month: 'Июл', users: 290, courses: 10, revenue: 980000 },
    { month: 'Авг', users: 350, courses: 16, revenue: 1420000 },
    { month: 'Сен', users: 520, courses: 22, revenue: 1850000 },
    { month: 'Окт', users: 610, courses: 28, revenue: 2100000 },
    { month: 'Ноя', users: 580, courses: 25, revenue: 1950000 },
    { month: 'Дек', users: 490, courses: 20, revenue: 1680000 },
  ];

  const categoryStats = [
    { name: 'Программирование', courses: 45, students: 2340, revenue: 8500000, color: 'bg-blue-500' },
    { name: 'Веб-разработка', courses: 38, students: 1890, revenue: 6200000, color: 'bg-purple-500' },
    { name: 'Data Science', courses: 22, students: 980, revenue: 4500000, color: 'bg-green-500' },
    { name: 'Дизайн', courses: 28, students: 1450, revenue: 3800000, color: 'bg-pink-500' },
    { name: 'Маркетинг', courses: 15, students: 720, revenue: 2100000, color: 'bg-orange-500' },
    { name: 'Бизнес', courses: 12, students: 540, revenue: 1800000, color: 'bg-cyan-500' },
  ];

  const topInstructors = [
    { name: 'Эрмек Бакиров', courses: 8, students: 1250, rating: 4.9, revenue: 2850000, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Ermek' },
    { name: 'Гульнара Сыдыкова', courses: 6, students: 980, rating: 4.8, revenue: 2100000, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Gulnara' },
    { name: 'Азамат Жумабеков', courses: 5, students: 750, rating: 4.9, revenue: 1650000, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Azamat' },
    { name: 'Айгуль Омурова', courses: 4, students: 620, rating: 4.7, revenue: 1200000, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aigul' },
    { name: 'Бакыт Мамытов', courses: 7, students: 890, rating: 4.8, revenue: 1980000, avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Bakyt' },
  ];

  const recentActivity = [
    { type: 'enrollment', message: 'Новая запись на курс "Python для начинающих"', time: '5 мин назад' },
    { type: 'course', message: 'Курс "React разработка" прошёл модерацию', time: '15 мин назад' },
    { type: 'payment', message: 'Получен платёж 15,000 сом', time: '32 мин назад' },
    { type: 'user', message: 'Зарегистрировался новый преподаватель', time: '1 час назад' },
    { type: 'review', message: 'Новый отзыв на курс "JavaScript"', time: '2 часа назад' },
    { type: 'enrollment', message: '10 новых записей за последний час', time: '2 часа назад' },
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' сом';
  };

  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Статистика платформы</h1>
            <p className="text-gray-600">Аналитика и отчёты</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="input"
            >
              <option value="week">За неделю</option>
              <option value="month">За месяц</option>
              <option value="quarter">За квартал</option>
              <option value="year">За год</option>
            </select>
            <button className="btn-primary flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Экспорт
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-purple-100 text-sm">Всего пользователей</span>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+12.5%</span>
            </div>
            <div className="text-3xl font-bold">{institutionStats.totalUsers.toLocaleString()}</div>
            <div className="text-purple-100 text-sm mt-1">
              {institutionStats.totalStudents} студентов, {institutionStats.totalTeachers} преподавателей
            </div>
          </div>

          <div className="card bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-blue-100 text-sm">Активных курсов</span>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+8.3%</span>
            </div>
            <div className="text-3xl font-bold">{institutionStats.activeCourses}</div>
            <div className="text-blue-100 text-sm mt-1">
              из {institutionStats.totalCourses} всего
            </div>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-100 text-sm">Завершаемость</span>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+3.2%</span>
            </div>
            <div className="text-3xl font-bold">{institutionStats.averageCompletion}%</div>
            <div className="text-green-100 text-sm mt-1">
              средний показатель
            </div>
          </div>

          <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-orange-100 text-sm">Общий доход</span>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+18.7%</span>
            </div>
            <div className="text-3xl font-bold">{formatPrice(15814000)}</div>
            <div className="text-orange-100 text-sm mt-1">
              за {period === 'month' ? 'месяц' : period === 'week' ? 'неделю' : period === 'quarter' ? 'квартал' : 'год'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 card">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Динамика дохода</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {monthlyData.map((data, index) => (
                <div key={data.month} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-purple-500 to-lavender-400 rounded-t-lg transition-all hover:from-purple-600 hover:to-lavender-500"
                    style={{ height: `${(data.revenue / maxRevenue) * 100}%` }}
                    title={formatPrice(data.revenue)}
                  />
                  <span className="text-xs text-gray-500 mt-2">{data.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Последняя активность</h3>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    activity.type === 'enrollment' ? 'bg-blue-100' :
                    activity.type === 'course' ? 'bg-purple-100' :
                    activity.type === 'payment' ? 'bg-green-100' :
                    activity.type === 'user' ? 'bg-orange-100' :
                    'bg-yellow-100'
                  }`}>
                    {activity.type === 'enrollment' && (
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                    )}
                    {activity.type === 'course' && (
                      <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    )}
                    {activity.type === 'payment' && (
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {activity.type === 'user' && (
                      <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    )}
                    {activity.type === 'review' && (
                      <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700 line-clamp-2">{activity.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Category Stats */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Статистика по категориям</h3>
            <div className="space-y-4">
              {categoryStats.map((cat, index) => (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-700">{cat.name}</span>
                    <span className="text-sm text-gray-500">{cat.courses} курсов</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${cat.color} rounded-full`}
                        style={{ width: `${(cat.students / categoryStats[0].students) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-700 w-20 text-right">
                      {cat.students.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Instructors */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Топ преподаватели</h3>
            <div className="space-y-4">
              {topInstructors.map((instructor, index) => (
                <div key={instructor.name} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-lavender-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <img
                    src={instructor.avatar}
                    alt={instructor.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900">{instructor.name}</div>
                    <div className="text-sm text-gray-500">{instructor.courses} курсов • {instructor.students} студентов</div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end">
                      <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                      <span className="font-medium">{instructor.rating}</span>
                    </div>
                    <div className="text-sm text-green-600 font-medium">{formatPrice(instructor.revenue)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Organizations Stats */}
        <div className="card">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Статистика организаций</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Организация</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Студенты</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Преподаватели</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Курсы</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Завершаемость</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Рейтинг</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {organizations.map(org => (
                  <tr key={org.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <img src={org.logo} alt={org.shortName} className="w-10 h-10 rounded-lg" />
                        <div>
                          <div className="font-medium text-gray-900">{org.shortName}</div>
                          <div className="text-sm text-gray-500 line-clamp-1">{org.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center font-medium">{org.stats.students.toLocaleString()}</td>
                    <td className="px-4 py-4 text-center font-medium">{org.stats.teachers}</td>
                    <td className="px-4 py-4 text-center font-medium">{org.stats.courses}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-500 rounded-full"
                            style={{ width: `${org.stats.completionRate}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{org.stats.completionRate}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                        <span className="font-medium">{org.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
