import { useParams, Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import OrganizationStats from '../../components/OrganizationStats';
import { getOrganizationById, organizationActivity } from '../../data/organizationMockData';
import { getAllUsers } from '../../utils/mockAuth';

export default function OrganizationDetail() {
  const { id } = useParams();
  const organization = getOrganizationById(parseInt(id));
  const allUsers = getAllUsers();

  if (!organization) {
    return (
      <div className="flex min-h-screen bg-purple-50">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="card text-center py-12">
            <svg
              className="w-16 h-16 text-gray-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-gray-600 mb-4">Организация не найдена</p>
            <Link to="/admin/organizations" className="btn-primary">
              Вернуться к списку
            </Link>
          </div>
        </main>
      </div>
    );
  }

  // Найти администратора организации
  const orgAdmin = allUsers.find(u => u.id === organization.adminId);

  // Активность этой организации
  const orgActivity = organizationActivity.filter(a => a.organizationId === organization.id);

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4">
              <img
                src={organization.logo}
                alt={organization.shortName}
                className="w-20 h-20 rounded-xl ring-4 ring-purple-100"
              />
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {organization.name}
                </h1>
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                    {organization.shortName}
                  </span>
                  <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    Активна
                  </span>
                </div>
                <p className="text-gray-600 mt-2">{organization.description}</p>
              </div>
            </div>
            <Link
              to={`/admin/organizations/${organization.id}/edit`}
              className="btn-primary flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span>Редактировать</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Statistics */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Статистика</h2>
              <OrganizationStats organization={organization} showDetailed={true} />
            </section>

            {/* Recent Activity */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Недавняя активность</h2>
              {orgActivity.length > 0 ? (
                <div className="space-y-3">
                  {orgActivity.map(activity => (
                    <div key={activity.id} className="card hover:border-2 hover:border-purple-200 transition-all">
                      <div className="flex items-start space-x-4">
                        <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
                          activity.type === 'course_added' ? 'bg-blue-100' :
                          activity.type === 'teacher_added' ? 'bg-purple-100' :
                          activity.type === 'milestone' ? 'bg-green-100' :
                          'bg-orange-100'
                        }`}>
                          {activity.type === 'course_added' && (
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                          )}
                          {activity.type === 'teacher_added' && (
                            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          )}
                          {activity.type === 'milestone' && (
                            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                          )}
                          {activity.type === 'settings_updated' && (
                            <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            </svg>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900">{activity.action}</p>
                          <p className="text-sm text-gray-600">{activity.details}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {new Date(activity.timestamp).toLocaleString('ru-RU')}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card text-center py-8">
                  <p className="text-gray-600">Нет недавней активности</p>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Контактная информация</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <p className="text-xs text-gray-600">Email</p>
                    <a href={`mailto:${organization.contactEmail}`} className="text-sm text-purple-600 hover:underline">
                      {organization.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div>
                    <p className="text-xs text-gray-600">Телефон</p>
                    <a href={`tel:${organization.contactPhone}`} className="text-sm text-purple-600 hover:underline">
                      {organization.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="text-xs text-gray-600">Адрес</p>
                    <p className="text-sm text-gray-900">{organization.address}</p>
                  </div>
                </div>

                {organization.website && (
                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                    <div>
                      <p className="text-xs text-gray-600">Веб-сайт</p>
                      <a href={organization.website} target="_blank" rel="noopener noreferrer" className="text-sm text-purple-600 hover:underline">
                        {organization.website}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Administrator */}
            {orgAdmin && (
              <div className="card">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Администратор</h3>
                <div className="flex items-center space-x-3">
                  <img
                    src={orgAdmin.avatar}
                    alt={orgAdmin.name}
                    className="w-12 h-12 rounded-full ring-2 ring-purple-200"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{orgAdmin.name}</p>
                    <p className="text-sm text-gray-600">{orgAdmin.email}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Settings */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Настройки</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Публичные курсы</span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    organization.settings.allowPublicCourses
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {organization.settings.allowPublicCourses ? 'Вкл' : 'Выкл'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Требуется одобрение</span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    organization.settings.requireApproval
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {organization.settings.requireApproval ? 'Вкл' : 'Выкл'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Сертификаты</span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    organization.settings.enableCertificates
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {organization.settings.enableCertificates ? 'Вкл' : 'Выкл'}
                  </span>
                </div>
              </div>
            </div>

            {/* Meta Information */}
            <div className="card bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Информация</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">ID организации:</span>
                  <span className="font-mono text-gray-900">{organization.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Дата создания:</span>
                  <span className="text-gray-900">
                    {new Date(organization.createdAt).toLocaleDateString('ru-RU')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Статус:</span>
                  <span className="font-semibold text-green-600">{organization.status}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
