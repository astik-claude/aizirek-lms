import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import OrgAdminSidebar from '../../components/OrgAdminSidebar';
import { getOrganizationById } from '../../data/organizationMockData';
import { formatPrice } from '../../data/mockData';

export default function OrgAdminCourses() {
  const { user } = useAuth();
  const organization = user?.organizationId ? getOrganizationById(user.organizationId) : null;
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock-данные курсов организации с ценами в сомах
  const courses = [
    {
      id: 1,
      title: 'Введение в программирование на Python',
      instructor: 'Эрмек Бакиров',
      students: 234,
      status: 'published',
      image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400',
      category: 'Программирование',
      rating: 4.8,
      lessons: 42,
      price: 4500,
      originalPrice: 6000,
      revenue: 1053000,
      completionRate: 78,
    },
    {
      id: 2,
      title: 'Веб-разработка: React и JavaScript',
      instructor: 'Гульнара Сыдыкова',
      students: 189,
      status: 'published',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
      category: 'Веб-разработка',
      rating: 4.9,
      lessons: 56,
      price: 7500,
      originalPrice: 9500,
      revenue: 1417500,
      completionRate: 65,
    },
    {
      id: 3,
      title: 'UX/UI Дизайн в Figma',
      instructor: 'Айгерим Токтомушева',
      students: 156,
      status: 'published',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
      category: 'Дизайн',
      rating: 4.7,
      lessons: 28,
      price: 5500,
      originalPrice: 7000,
      revenue: 858000,
      completionRate: 82,
    },
    {
      id: 4,
      title: 'DevOps и облачные технологии',
      instructor: 'Бакыт Мамытов',
      students: 145,
      status: 'published',
      image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400',
      category: 'DevOps',
      rating: 4.8,
      lessons: 64,
      price: 11000,
      originalPrice: 14000,
      revenue: 1595000,
      completionRate: 55,
    },
    {
      id: 5,
      title: 'Data Science и машинное обучение',
      instructor: 'Азамат Жумабеков',
      students: 312,
      status: 'published',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
      category: 'Data Science',
      rating: 4.9,
      lessons: 72,
      price: 12000,
      originalPrice: 15000,
      revenue: 3744000,
      completionRate: 45,
    },
    {
      id: 6,
      title: 'Мобильная разработка на Flutter',
      instructor: 'Нурбек Исаков',
      students: 98,
      status: 'draft',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400',
      category: 'Мобильная разработка',
      rating: 0,
      lessons: 45,
      price: 9000,
      originalPrice: 12000,
      revenue: 0,
      completionRate: 0,
    },
    {
      id: 7,
      title: 'Кибербезопасность для начинающих',
      instructor: 'Темирбек Жумалиев',
      students: 0,
      status: 'pending',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400',
      category: 'Безопасность',
      rating: 0,
      lessons: 32,
      price: 8000,
      originalPrice: 10000,
      revenue: 0,
      completionRate: 0,
    },
  ];

  const categories = ['Программирование', 'Веб-разработка', 'Дизайн', 'DevOps', 'Data Science', 'Мобильная разработка', 'Безопасность'];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || course.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || course.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalRevenue = courses.reduce((sum, c) => sum + c.revenue, 0);
  const totalStudents = courses.reduce((sum, c) => sum + c.students, 0);

  const getStatusBadge = (status) => {
    const styles = {
      published: 'bg-green-100 text-green-700',
      draft: 'bg-gray-100 text-gray-600',
      pending: 'bg-yellow-100 text-yellow-700',
    };
    const labels = {
      published: 'Опубликован',
      draft: 'Черновик',
      pending: 'На проверке',
    };
    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>
        {labels[status]}
      </span>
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
                Курсы
              </h1>
              <p className="text-gray-600">
                Управление курсами {organization?.shortName}
              </p>
            </div>
            <Link to="/teacher/courses/create" className="btn-primary flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Создать курс</span>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <p className="text-blue-100 text-sm font-medium mb-1">Всего курсов</p>
            <p className="text-3xl font-bold">{courses.length}</p>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <p className="text-green-100 text-sm font-medium mb-1">Опубликовано</p>
            <p className="text-3xl font-bold">{courses.filter(c => c.status === 'published').length}</p>
          </div>

          <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <p className="text-orange-100 text-sm font-medium mb-1">Черновики</p>
            <p className="text-3xl font-bold">{courses.filter(c => c.status === 'draft').length}</p>
          </div>

          <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
            <p className="text-purple-100 text-sm font-medium mb-1">Студентов</p>
            <p className="text-3xl font-bold">{totalStudents}</p>
          </div>

          <div className="card bg-gradient-to-br from-pink-500 to-rose-500 text-white">
            <p className="text-pink-100 text-sm font-medium mb-1">Общий доход</p>
            <p className="text-xl font-bold">{formatPrice(totalRevenue)}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Поиск курсов..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <svg
                className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Category Filter */}
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">Все категории</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">Все статусы</option>
              <option value="published">Опубликованные</option>
              <option value="draft">Черновики</option>
              <option value="pending">На проверке</option>
            </select>
          </div>
        </div>

        {/* Courses List */}
        <div className="space-y-4">
          {filteredCourses.map(course => (
            <div key={course.id} className="card hover:border-2 hover:border-purple-200 transition-all">
              <div className="flex items-start space-x-4">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-40 h-28 object-cover rounded-xl"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-lg font-bold text-gray-900">{course.title}</h3>
                        {getStatusBadge(course.status)}
                      </div>
                      <p className="text-sm text-gray-600">Преподаватель: {course.instructor}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                          {course.category}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-purple-600">{formatPrice(course.price)}</p>
                      {course.originalPrice > course.price && (
                        <p className="text-sm text-gray-400 line-through">{formatPrice(course.originalPrice)}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-3 mt-4">
                    <div className="text-center p-2 bg-blue-50 rounded-xl">
                      <p className="text-xl font-bold text-blue-600">{course.students}</p>
                      <p className="text-xs text-gray-600">Студентов</p>
                    </div>
                    <div className="text-center p-2 bg-purple-50 rounded-xl">
                      <p className="text-xl font-bold text-purple-600">{course.lessons}</p>
                      <p className="text-xs text-gray-600">Уроков</p>
                    </div>
                    <div className="text-center p-2 bg-yellow-50 rounded-xl">
                      {course.rating > 0 ? (
                        <div className="flex items-center justify-center space-x-1">
                          <p className="text-xl font-bold text-yellow-600">{course.rating}</p>
                          <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-400">-</p>
                      )}
                      <p className="text-xs text-gray-600">Рейтинг</p>
                    </div>
                    <div className="text-center p-2 bg-green-50 rounded-xl">
                      <p className="text-xl font-bold text-green-600">{course.completionRate}%</p>
                      <p className="text-xs text-gray-600">Завершаемость</p>
                    </div>
                    <div className="text-center p-2 bg-pink-50 rounded-xl">
                      <p className="text-sm font-bold text-pink-600">{formatPrice(course.revenue)}</p>
                      <p className="text-xs text-gray-600">Доход</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-end gap-2">
                    <Link to={`/courses/${course.id}`} className="btn-secondary text-sm">
                      Просмотр
                    </Link>
                    <Link to={`/teacher/courses/${course.id}/edit`} className="btn-primary text-sm">
                      Редактировать
                    </Link>
                    {course.status === 'pending' && (
                      <button className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors text-sm font-medium">
                        Одобрить
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="card text-center py-12">
            <p className="text-gray-500">Курсы не найдены</p>
          </div>
        )}

        {/* Revenue Summary */}
        <div className="card mt-8 bg-gradient-to-br from-purple-50 to-lavender-50">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Сводка по доходам</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-white rounded-xl shadow-sm">
              <p className="text-sm text-gray-600 mb-1">Средняя цена курса</p>
              <p className="text-2xl font-bold text-purple-600">
                {formatPrice(Math.round(courses.reduce((sum, c) => sum + c.price, 0) / courses.length))}
              </p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm">
              <p className="text-sm text-gray-600 mb-1">Средний доход с курса</p>
              <p className="text-2xl font-bold text-green-600">
                {formatPrice(Math.round(totalRevenue / courses.filter(c => c.revenue > 0).length))}
              </p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm">
              <p className="text-sm text-gray-600 mb-1">Потенциальный доход</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatPrice(courses.reduce((sum, c) => sum + (c.price * c.students), 0))}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
