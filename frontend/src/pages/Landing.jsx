import { Link } from 'react-router-dom';
import { getTopOrganizations } from '../data/organizationMockData';
import OrganizationCard from '../components/OrganizationCard';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/mockData';

export default function Landing() {
  const topOrganizations = getTopOrganizations(6);
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-lavender-50 to-lilac-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-purple-600 shadow-soft">
                  🎓 Платформа нового поколения
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Учитесь с
                <span className="bg-gradient-to-r from-purple-600 to-lavender-600 bg-clip-text text-transparent">
                  {' '}удовольствием
                </span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Aizirek LMS — современная образовательная платформа для учебных заведений.
                Создавайте курсы, управляйте обучением и взаимодействуйте со студентами.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/dashboard" className="btn-primary">
                  Начать обучение
                </Link>
                <button className="btn-secondary">
                  Узнать больше
                </button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <p className="text-3xl font-bold text-purple-600">50K+</p>
                  <p className="text-sm text-gray-600">Студентов</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-purple-600">500+</p>
                  <p className="text-sm text-gray-600">Курсов</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-purple-600">200+</p>
                  <p className="text-sm text-gray-600">Преподавателей</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=600&fit=crop"
                  alt="Students learning"
                  className="rounded-3xl shadow-soft-lg"
                />
              </div>
              <div className="absolute top-8 -right-8 w-72 h-72 bg-gradient-to-br from-purple-400 to-lavender-400 rounded-full blur-3xl opacity-20"></div>
              <div className="absolute -bottom-8 -left-8 w-72 h-72 bg-gradient-to-br from-lilac-400 to-purple-400 rounded-full blur-3xl opacity-20"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Почему выбирают <span className="text-purple-600">Aizirek LMS</span>
          </h2>
          <p className="text-xl text-gray-600">
            Все необходимое для эффективного онлайн-обучения
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: '🎯',
              title: 'Интуитивный интерфейс',
              description: 'Современный и понятный дизайн делает обучение комфортным и приятным'
            },
            {
              icon: '📚',
              title: 'Богатый функционал',
              description: 'Курсы, задания, тесты, форумы, аналитика - все в одном месте'
            },
            {
              icon: '📊',
              title: 'Аналитика прогресса',
              description: 'Отслеживайте свои успехи и следите за статистикой в реальном времени'
            },
            {
              icon: '💬',
              title: 'Коммуникация',
              description: 'Общайтесь с преподавателями и одногруппниками в форумах и чатах'
            },
            {
              icon: '🏆',
              title: 'Сертификаты',
              description: 'Получайте сертификаты о завершении курсов и демонстрируйте достижения'
            },
            {
              icon: '📱',
              title: 'Мобильная версия',
              description: 'Учитесь в любое время и в любом месте с любого устройства'
            },
          ].map((feature, index) => (
            <div key={index} className="card group hover:scale-105 transition-transform duration-200">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Courses Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Популярные <span className="text-purple-600">курсы</span>
          </h2>
          <p className="text-xl text-gray-600">
            Лучшие курсы от независимых преподавателей
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses
            .filter(course => !course.organizationId)
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 6)
            .map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/dashboard" className="btn-secondary inline-flex items-center space-x-2">
            <span>Посмотреть все курсы</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Popular Organizations Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Популярные <span className="text-purple-600">организации</span>
          </h2>
          <p className="text-xl text-gray-600">
            Ведущие учебные заведения Кыргызстана на нашей платформе
          </p>
        </div>

        <div className="space-y-6">
          {topOrganizations.map(org => (
            <OrganizationCard key={org.id} organization={org} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/organizations" className="btn-secondary inline-flex items-center space-x-2">
            <span>Посмотреть все организации</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-purple-600 to-lavender-600 rounded-3xl p-12 text-center shadow-soft-lg">
          <h2 className="text-4xl font-bold text-white mb-4">
            Готовы начать обучение?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Присоединяйтесь к тысячам студентов, которые уже учатся на нашей платформе
          </p>
          <Link to="/dashboard" className="inline-block px-8 py-4 bg-white text-purple-600 font-bold rounded-xl hover:bg-purple-50 transition-colors shadow-soft">
            Перейти к курсам
          </Link>
        </div>
      </div>
    </div>
  );
}
