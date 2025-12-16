import { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { allCourses } from '../../data/courseDetailMockData';
import { organizations } from '../../data/organizationMockData';

export default function AdminCourses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Расширенные данные курсов с организациями
  const coursesWithOrgs = allCourses.map((course, index) => ({
    ...course,
    organization: organizations[index % organizations.length],
    status: ['active', 'active', 'active', 'pending', 'draft'][index % 5],
    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    enrollments: course.students || Math.floor(Math.random() * 500) + 50,
    revenue: (course.price || 15000) * (course.students || 100),
  }));

  const categories = [...new Set(allCourses.map(c => c.category))];

  const filteredCourses = coursesWithOrgs
    .filter(course => {
      if (searchTerm) {
        const query = searchTerm.toLowerCase();
        return (
          course.title.toLowerCase().includes(query) ||
          course.instructor.toLowerCase().includes(query) ||
          course.organization.name.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .filter(course => filterCategory === 'all' || course.category === filterCategory)
    .filter(course => filterStatus === 'all' || course.status === filterStatus)
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'popular') return b.enrollments - a.enrollments;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'revenue') return b.revenue - a.revenue;
      return 0;
    });

  const stats = {
    total: coursesWithOrgs.length,
    active: coursesWithOrgs.filter(c => c.status === 'active').length,
    pending: coursesWithOrgs.filter(c => c.status === 'pending').length,
    totalEnrollments: coursesWithOrgs.reduce((sum, c) => sum + c.enrollments, 0),
    totalRevenue: coursesWithOrgs.reduce((sum, c) => sum + c.revenue, 0),
  };

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      draft: 'bg-gray-100 text-gray-700',
    };
    const labels = {
      active: 'Активен',
      pending: 'На модерации',
      draft: 'Черновик',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' сом';
  };

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Все курсы</h1>
          <p className="text-gray-600">Управление курсами на платформе</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="text-purple-100 text-sm">Всего курсов</div>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <div className="text-2xl font-bold">{stats.active}</div>
            <div className="text-green-100 text-sm">Активных</div>
          </div>
          <div className="card bg-gradient-to-br from-yellow-500 to-orange-500 text-white">
            <div className="text-2xl font-bold">{stats.pending}</div>
            <div className="text-yellow-100 text-sm">На модерации</div>
          </div>
          <div className="card bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <div className="text-2xl font-bold">{stats.totalEnrollments.toLocaleString()}</div>
            <div className="text-blue-100 text-sm">Записей</div>
          </div>
          <div className="card bg-gradient-to-br from-pink-500 to-rose-500 text-white">
            <div className="text-2xl font-bold">{formatPrice(stats.totalRevenue)}</div>
            <div className="text-pink-100 text-sm">Общий доход</div>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Поиск по названию, преподавателю, организации..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input w-full pl-10"
                />
              </div>
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="input"
            >
              <option value="all">Все категории</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input"
            >
              <option value="all">Все статусы</option>
              <option value="active">Активные</option>
              <option value="pending">На модерации</option>
              <option value="draft">Черновики</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input"
            >
              <option value="newest">Новые</option>
              <option value="popular">Популярные</option>
              <option value="rating">По рейтингу</option>
              <option value="revenue">По доходу</option>
            </select>
          </div>
        </div>

        {/* Courses Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Курс</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Организация</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Категория</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Статус</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Рейтинг</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Студенты</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Доход</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredCourses.map(course => (
                  <tr key={course.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <div className="font-medium text-gray-900 line-clamp-1">{course.title}</div>
                          <div className="text-sm text-gray-500">{course.instructor}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <img
                          src={course.organization.logo}
                          alt={course.organization.shortName}
                          className="w-6 h-6 rounded"
                        />
                        <span className="text-sm text-gray-700">{course.organization.shortName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                        {course.category}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      {getStatusBadge(course.status)}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                        <span className="font-medium">{course.rating}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center font-medium text-gray-900">
                      {course.enrollments.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 text-right font-medium text-green-600">
                      {formatPrice(course.revenue)}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Просмотр">
                          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        {course.status === 'pending' && (
                          <button className="p-2 hover:bg-green-100 rounded-lg transition-colors" title="Одобрить">
                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                        )}
                        <button className="p-2 hover:bg-red-100 rounded-lg transition-colors" title="Удалить">
                          <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Курсы не найдены</h3>
              <p className="text-gray-500">Попробуйте изменить параметры поиска</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
