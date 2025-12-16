import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import OrgAdminSidebar from '../../components/OrgAdminSidebar';
import OrganizationStats from '../../components/OrganizationStats';
import { getOrganizationById } from '../../data/organizationMockData';

export default function OrgAdminDashboard() {
  const { user } = useAuth();
  const organization = user?.organizationId ? getOrganizationById(user.organizationId) : null;

  if (!organization) {
    return (
      <div className="flex min-h-screen bg-purple-50">
        <OrgAdminSidebar />
        <main className="flex-1 p-8">
          <div className="card text-center py-12">
            <p className="text-gray-600">Организация не найдена</p>
          </div>
        </main>
      </div>
    );
  }

  // Mock-данные для недавней активности
  const recentActivity = [
    {
      id: 1,
      type: 'teacher_added',
      title: 'Добавлен новый преподаватель',
      details: 'Азамат Токтомушев присоединился к команде',
      time: '2 часа назад',
    },
    {
      id: 2,
      type: 'course_published',
      title: 'Опубликован новый курс',
      details: 'Основы веб-разработки',
      time: '5 часов назад',
    },
    {
      id: 3,
      type: 'student_enrolled',
      title: 'Новый студент',
      details: '15 новых студентов записались на курсы',
      time: '1 день назад',
    },
    {
      id: 4,
      type: 'milestone',
      title: 'Достижение',
      details: `${organization.stats.students} активных студентов!`,
      time: '2 дня назад',
    },
  ];

  // Mock-данные для ожидающих одобрения
  const pendingApprovals = [
    {
      id: 1,
      title: 'Новый курс на проверке',
      course: 'Python для начинающих',
      author: 'Эркин Бекмуратов',
      submittedAt: '1 час назад',
    },
    {
      id: 2,
      title: 'Обновление курса',
      course: 'JavaScript: Основы',
      author: 'Гульнара Абдылдаева',
      submittedAt: '3 часа назад',
    },
  ];

  return (
    <div className="flex min-h-screen bg-purple-50">
      <OrgAdminSidebar />

      <main className="flex-1 p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Панель управления организацией
          </h1>
          <p className="text-gray-600">
            Добро пожаловать, {user?.name}! Управляйте {organization.shortName}
          </p>
        </div>

        {/* Organization Stats */}
        <div className="mb-8">
          <OrganizationStats organization={organization} showDetailed={false} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Быстрые действия</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  to="/org-admin/teachers"
                  className="card hover:border-2 hover:border-purple-200 transition-all group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                      <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Добавить преподавателя</p>
                      <p className="text-sm text-gray-600">Пригласить нового члена команды</p>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/org-admin/courses"
                  className="card hover:border-2 hover:border-purple-200 transition-all group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Создать курс</p>
                      <p className="text-sm text-gray-600">Добавить новый учебный курс</p>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/org-admin/statistics"
                  className="card hover:border-2 hover:border-purple-200 transition-all group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Просмотреть отчеты</p>
                      <p className="text-sm text-gray-600">Аналитика и статистика</p>
                    </div>
                  </div>
                </Link>

                <Link
                  to="/org-admin/settings"
                  className="card hover:border-2 hover:border-purple-200 transition-all group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                      <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Настройки</p>
                      <p className="text-sm text-gray-600">Управление организацией</p>
                    </div>
                  </div>
                </Link>
              </div>
            </section>

            {/* Pending Approvals */}
            {organization.settings.requireApproval && pendingApprovals.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Ожидают одобрения</h2>
                  <span className="bg-orange-100 text-orange-600 text-sm font-semibold px-3 py-1 rounded-full">
                    {pendingApprovals.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {pendingApprovals.map(item => (
                    <div key={item.id} className="card hover:border-2 hover:border-orange-200 transition-all">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{item.title}</p>
                          <p className="text-sm text-gray-600">{item.course}</p>
                          <div className="flex items-center space-x-3 mt-1">
                            <span className="text-xs text-gray-500">Автор: {item.author}</span>
                            <span className="text-xs text-gray-400">{item.submittedAt}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="btn-secondary text-sm">
                            Просмотр
                          </button>
                          <button className="btn-primary text-sm">
                            Одобрить
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Recent Activity */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Недавняя активность</h2>
              <div className="space-y-3">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="card">
                    <div className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
                        activity.type === 'teacher_added' ? 'bg-purple-100' :
                        activity.type === 'course_published' ? 'bg-blue-100' :
                        activity.type === 'student_enrolled' ? 'bg-green-100' :
                        'bg-orange-100'
                      }`}>
                        {activity.type === 'teacher_added' && (
                          <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        )}
                        {activity.type === 'course_published' && (
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        )}
                        {activity.type === 'student_enrolled' && (
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                          </svg>
                        )}
                        {activity.type === 'milestone' && (
                          <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900">{activity.title}</p>
                        <p className="text-sm text-gray-600">{activity.details}</p>
                        <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Organization Info */}
            <div className="card bg-gradient-to-br from-purple-50 to-lavender-50">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Ваша организация</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Рейтинг</span>
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                    <span className="font-semibold text-purple-600">{organization.rating}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Создана</span>
                  <span className="text-sm font-medium text-gray-900">
                    {new Date(organization.createdAt).toLocaleDateString('ru-RU')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Статус</span>
                  <span className="text-sm font-semibold text-green-600">Активна</span>
                </div>
              </div>
            </div>

            {/* Goals/Targets */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Цели</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Цель студентов: 3000</span>
                    <span className="font-semibold text-purple-600">
                      {Math.round((organization.stats.students / 3000) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-lavender-500 h-2 rounded-full"
                      style={{ width: `${Math.min((organization.stats.students / 3000) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Завершаемость: 90%</span>
                    <span className="font-semibold text-green-600">
                      {Math.round((organization.stats.completionRate / 90) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                      style={{ width: `${Math.min((organization.stats.completionRate / 90) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
