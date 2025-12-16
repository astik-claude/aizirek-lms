import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import OrganizationStats from '../components/OrganizationStats';
import CourseCard from '../components/CourseCard';
import { getOrganizationById } from '../data/organizationMockData';
import { courses } from '../data/mockData';

export default function OrganizationDetail() {
  const { id } = useParams();
  const organization = getOrganizationById(parseInt(id));

  // Фильтруем курсы этой организации
  const organizationCourses = courses.filter(course => course.organizationId === parseInt(id));

  if (!organization) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-purple-50 flex items-center justify-center">
          <div className="card text-center max-w-md">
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
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Организация не найдена</h2>
            <p className="text-gray-600 mb-6">К сожалению, запрашиваемая организация не существует</p>
            <Link to="/organizations" className="btn-primary">
              Вернуться к списку
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumbs */}
          <nav className="mb-8 flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-purple-600">
              Главная
            </Link>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link to="/organizations" className="text-gray-600 hover:text-purple-600">
              Организации
            </Link>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-gray-900 font-medium">{organization.shortName}</span>
          </nav>

          {/* Organization Header */}
          <div className="card mb-8">
            <div className="flex items-start space-x-6">
              <img
                src={organization.logo}
                alt={organization.shortName}
                className="w-24 h-24 rounded-xl ring-4 ring-purple-100 flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {organization.name}
                    </h1>
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                        {organization.shortName}
                      </span>
                      <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                        Активна
                      </span>
                      <div className="flex items-center space-x-1">
                        <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                        <span className="text-lg font-bold text-gray-900">{organization.rating}</span>
                        <span className="text-sm text-gray-500">рейтинг</span>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {organization.description}
                    </p>
                  </div>
                </div>

                {/* Quick Contact */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
                  {organization.website && (
                    <a
                      href={organization.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-sm text-purple-600 hover:text-purple-700"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                      <span>Веб-сайт</span>
                    </a>
                  )}
                  <a
                    href={`mailto:${organization.contactEmail}`}
                    className="flex items-center space-x-2 text-sm text-purple-600 hover:text-purple-700"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>{organization.contactEmail}</span>
                  </a>
                  <a
                    href={`tel:${organization.contactPhone}`}
                    className="flex items-center space-x-2 text-sm text-purple-600 hover:text-purple-700"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>{organization.contactPhone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Статистика</h2>
            <OrganizationStats organization={organization} showDetailed={true} />
          </div>

          {/* About Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">О нас</h3>
                <p className="text-gray-600 leading-relaxed">
                  {organization.description}
                </p>
              </div>

              {/* What We Offer */}
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Что мы предлагаем</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Качественные курсы</p>
                      <p className="text-sm text-gray-600">{organization.stats.courses} активных программ обучения</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Опытные преподаватели</p>
                      <p className="text-sm text-gray-600">{organization.stats.teachers} квалифицированных специалистов</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Высокая завершаемость</p>
                      <p className="text-sm text-gray-600">{organization.stats.completionRate}% студентов завершают курсы</p>
                    </div>
                  </div>

                  {organization.settings.enableCertificates && (
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-1">Сертификаты</p>
                        <p className="text-sm text-gray-600">Официальные сертификаты по завершению</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Organization Courses */}
              {organizationCourses.length > 0 && (
                <div className="card">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Курсы организации</h3>
                    <span className="text-sm font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                      {organizationCourses.length} курсов
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {organizationCourses.map(course => (
                      <CourseCard key={course.id} course={course} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <div className="card">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Контакты</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Адрес</p>
                      <p className="text-sm text-gray-900">{organization.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Email</p>
                      <a href={`mailto:${organization.contactEmail}`} className="text-sm text-purple-600 hover:underline">
                        {organization.contactEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Телефон</p>
                      <a href={`tel:${organization.contactPhone}`} className="text-sm text-purple-600 hover:underline">
                        {organization.contactPhone}
                      </a>
                    </div>
                  </div>

                  {organization.website && (
                    <div className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Веб-сайт</p>
                        <a href={organization.website} target="_blank" rel="noopener noreferrer" className="text-sm text-purple-600 hover:underline">
                          {organization.website}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* CTA Card */}
              <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
                <h3 className="text-lg font-bold mb-2">Заинтересованы?</h3>
                <p className="text-purple-100 text-sm mb-4">
                  Свяжитесь с нами, чтобы узнать больше о наших программах
                </p>
                <a
                  href={`mailto:${organization.contactEmail}`}
                  className="block w-full text-center px-4 py-2 bg-white text-purple-600 font-semibold rounded-xl hover:bg-purple-50 transition-colors"
                >
                  Связаться
                </a>
              </div>

              {/* Info Card */}
              <div className="card bg-gray-50">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Информация</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Создана:</span>
                    <span className="font-medium text-gray-900">
                      {new Date(organization.createdAt).toLocaleDateString('ru-RU')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Статус:</span>
                    <span className="font-semibold text-green-600">Активна</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
