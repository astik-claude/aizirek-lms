import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import OrganizationCard from '../components/OrganizationCard';
import { organizationsAPI } from '../services/api';

export default function OrganizationsList() {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        const data = await organizationsAPI.getAll();
        setOrganizations(data);
      } catch (error) {
        console.error('Error fetching organizations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrganizations();
  }, []);

  // Фильтрация и сортировка
  const filteredOrganizations = organizations
    .filter(org => {
      const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        org.shortName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (org.description || '').toLowerCase().includes(searchTerm.toLowerCase());

      return matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'students') return (b.stats?.students || 0) - (a.stats?.students || 0);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  // Calculate totals
  const totalStudents = organizations.reduce((sum, org) => sum + (org.stats?.students || 0), 0);
  const totalTeachers = organizations.reduce((sum, org) => sum + (org.stats?.teachers || 0), 0);
  const totalCourses = organizations.reduce((sum, org) => sum + (org.stats?.courses || 0), 0);

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-purple-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Загрузка организаций...</p>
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
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Учебные организации
            </h1>
            <p className="text-xl text-gray-600">
              Ведущие образовательные учреждения Кыргызстана на платформе Aizirek LMS
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="card text-center">
              <p className="text-3xl font-bold text-purple-600">
                {organizations.length}
              </p>
              <p className="text-sm text-gray-600">Организаций</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-blue-600">
                {totalStudents}
              </p>
              <p className="text-sm text-gray-600">Студентов</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-green-600">
                {totalTeachers}
              </p>
              <p className="text-sm text-gray-600">Преподавателей</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-orange-600">
                {totalCourses}
              </p>
              <p className="text-sm text-gray-600">Курсов</p>
            </div>
          </div>

          {/* Filters */}
          <div className="card mb-8">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Поиск организаций..."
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
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>

              {/* Sort */}
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600 whitespace-nowrap">Сортировать:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="rating">По рейтингу</option>
                  <option value="students">По студентам</option>
                  <option value="name">По названию</option>
                </select>
              </div>
            </div>
          </div>

          {/* Organizations List */}
          <div className="space-y-6">
            {filteredOrganizations.length > 0 ? (
              filteredOrganizations.map(org => (
                <OrganizationCard key={org._id || org.id} organization={org} />
              ))
            ) : (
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
                <p className="text-gray-600 mb-4">Организации не найдены</p>
                <button
                  onClick={() => setSearchTerm('')}
                  className="btn-secondary"
                >
                  Сбросить фильтры
                </button>
              </div>
            )}
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center card bg-gradient-to-r from-purple-500 to-lavender-500 text-white">
            <h2 className="text-2xl font-bold mb-4">
              Хотите добавить свою организацию?
            </h2>
            <p className="text-purple-100 mb-6">
              Свяжитесь с нами, чтобы присоединиться к платформе Aizirek LMS
            </p>
            <Link to="/login" className="inline-block px-8 py-3 bg-white text-purple-600 font-bold rounded-xl hover:bg-purple-50 transition-colors">
              Связаться с нами
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
