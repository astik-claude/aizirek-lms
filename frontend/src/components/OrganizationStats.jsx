import PropTypes from 'prop-types';

export default function OrganizationStats({ organization, showDetailed = false }) {
  const stats = organization.stats;

  // Базовая статистика (всегда показывается)
  const basicStats = [
    {
      label: 'Всего студентов',
      value: stats.students,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      color: 'blue',
      bgGradient: 'from-blue-500 to-cyan-500',
    },
    {
      label: 'Преподавателей',
      value: stats.teachers,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'purple',
      bgGradient: 'from-purple-500 to-lavender-500',
    },
    {
      label: 'Активных курсов',
      value: stats.courses,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      color: 'green',
      bgGradient: 'from-green-500 to-emerald-500',
    },
    {
      label: 'Завершаемость',
      value: `${stats.completionRate}%`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'orange',
      bgGradient: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Базовая статистика */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {basicStats.map((stat, index) => (
          <div
            key={index}
            className={`card bg-gradient-to-br ${stat.bgGradient} text-white`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-${stat.color}-100 text-sm font-medium mb-1`}>
                  {stat.label}
                </p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Детальная статистика */}
      {showDetailed && (
        <>
          {/* Показатели эффективности */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Показатели эффективности</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Студентов на преподавателя</span>
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <p className="text-2xl font-bold text-blue-600">
                  {Math.round(stats.students / stats.teachers)}
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Студентов на курс</span>
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <p className="text-2xl font-bold text-purple-600">
                  {Math.round(stats.students / stats.courses)}
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Курсов на преподавателя</span>
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <p className="text-2xl font-bold text-green-600">
                  {(stats.courses / stats.teachers).toFixed(1)}
                </p>
              </div>
            </div>
          </div>

          {/* Прогресс и активность */}
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Активность обучения</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Уровень завершаемости курсов</span>
                  <span className="font-semibold text-purple-600">{stats.completionRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-lavender-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${stats.completionRate}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">Отличная</p>
                  <p className="text-xl font-bold text-green-600">
                    {Math.round(stats.completionRate * 0.4)}%
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">Хорошая</p>
                  <p className="text-xl font-bold text-blue-600">
                    {Math.round(stats.completionRate * 0.35)}%
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">Средняя</p>
                  <p className="text-xl font-bold text-orange-600">
                    {Math.round(stats.completionRate * 0.25)}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Рейтинг организации */}
          <div className="card bg-gradient-to-br from-yellow-50 to-orange-50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Рейтинг организации</h3>
                <p className="text-sm text-gray-600 mb-4">
                  На основе количества активных студентов
                </p>
                <div className="flex items-center space-x-2">
                  <svg className="w-8 h-8 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                  <span className="text-4xl font-bold text-gray-900">{organization.rating}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-2xl font-bold">{stats.students}</p>
                    <p className="text-xs">студентов</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

OrganizationStats.propTypes = {
  organization: PropTypes.shape({
    rating: PropTypes.number.isRequired,
    stats: PropTypes.shape({
      students: PropTypes.number.isRequired,
      teachers: PropTypes.number.isRequired,
      courses: PropTypes.number.isRequired,
      completionRate: PropTypes.number.isRequired,
    }).isRequired,
  }).isRequired,
  showDetailed: PropTypes.bool,
};
