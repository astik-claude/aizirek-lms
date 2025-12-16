import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import OrgAdminSidebar from '../../components/OrgAdminSidebar';
import { getOrganizationById } from '../../data/organizationMockData';

export default function OrgAdminTeachers() {
  const { user } = useAuth();
  const organization = user?.organizationId ? getOrganizationById(user.organizationId) : null;
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  // Mock-данные преподавателей с кыргызскими именами
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      name: 'Азамат Токтомушев',
      email: 'azamat.toktomushev@mail.kg',
      phone: '+996 555 12 34 56',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Azamat',
      specialty: 'Python, Data Science',
      courses: 5,
      students: 234,
      rating: 4.8,
      joinedAt: '2024-01-15',
      status: 'active',
      bio: 'Senior Python Developer с 8-летним опытом. Специалист по машинному обучению и анализу данных.',
    },
    {
      id: 2,
      name: 'Гульнара Абдылдаева',
      email: 'gulnara.abdyldaeva@mail.kg',
      phone: '+996 700 98 76 54',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Gulnara',
      specialty: 'UX/UI Design, Figma',
      courses: 3,
      students: 156,
      rating: 4.9,
      joinedAt: '2024-02-20',
      status: 'active',
      bio: 'Lead UX Designer. 6 лет опыта в проектировании интерфейсов для web и mobile приложений.',
    },
    {
      id: 3,
      name: 'Эркин Бекмуратов',
      email: 'erkin.bekmuratov@mail.kg',
      phone: '+996 550 11 22 33',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Erkin',
      specialty: 'DevOps, Cloud',
      courses: 4,
      students: 189,
      rating: 4.7,
      joinedAt: '2023-12-10',
      status: 'active',
      bio: 'DevOps Engineer в международной компании. Эксперт по Docker, Kubernetes и AWS.',
    },
    {
      id: 4,
      name: 'Нурзат Касымова',
      email: 'nurzat.kasymova@mail.kg',
      phone: '+996 772 33 44 55',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Nurzat',
      specialty: 'React, JavaScript',
      courses: 2,
      students: 98,
      rating: 4.6,
      joinedAt: '2024-03-05',
      status: 'active',
      bio: 'Frontend Developer с фокусом на React экосистему. Ментор для начинающих разработчиков.',
    },
    {
      id: 5,
      name: 'Темирбек Жумалиев',
      email: 'temirbek.zhumaliev@mail.kg',
      phone: '+996 555 66 77 88',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Temirbek',
      specialty: 'Machine Learning',
      courses: 1,
      students: 45,
      rating: 4.5,
      joinedAt: '2024-04-10',
      status: 'pending',
      bio: 'ML Engineer. Специализируется на NLP и Computer Vision проектах.',
    },
  ]);

  const [newTeacher, setNewTeacher] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: '',
    bio: '',
  });

  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddTeacher = (e) => {
    e.preventDefault();
    const teacher = {
      id: teachers.length + 1,
      ...newTeacher,
      avatar: `https://api.dicebear.com/7.x/shapes/svg?seed=${newTeacher.name.replace(/\s/g, '')}`,
      courses: 0,
      students: 0,
      rating: 0,
      joinedAt: new Date().toISOString().split('T')[0],
      status: 'pending',
    };
    setTeachers([...teachers, teacher]);
    setNewTeacher({ name: '', email: '', phone: '', specialty: '', bio: '' });
    setShowAddModal(false);
  };

  const handleViewTeacher = (teacher) => {
    setSelectedTeacher(teacher);
    setShowViewModal(true);
  };

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      inactive: 'bg-gray-100 text-gray-600',
    };
    const labels = {
      active: 'Активный',
      pending: 'Ожидает',
      inactive: 'Неактивный',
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
                Преподаватели
              </h1>
              <p className="text-gray-600">
                Управление преподавательским составом {organization?.shortName}
              </p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Добавить преподавателя</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Всего преподавателей</p>
                <p className="text-3xl font-bold">{teachers.length}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">Всего курсов</p>
                <p className="text-3xl font-bold">{teachers.reduce((sum, t) => sum + t.courses, 0)}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">Средний рейтинг</p>
                <div className="flex items-center space-x-1">
                  <p className="text-3xl font-bold">
                    {(teachers.filter(t => t.rating > 0).reduce((sum, t) => sum + t.rating, 0) / teachers.filter(t => t.rating > 0).length).toFixed(1)}
                  </p>
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                </div>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium mb-1">Всего студентов</p>
                <p className="text-3xl font-bold">{teachers.reduce((sum, t) => sum + t.students, 0)}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="card mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Поиск преподавателей по имени, email или специализации..."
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
        </div>

        {/* Teachers List */}
        <div className="space-y-4">
          {filteredTeachers.map(teacher => (
            <div key={teacher.id} className="card hover:border-2 hover:border-purple-200 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={teacher.avatar}
                    alt={teacher.name}
                    className="w-16 h-16 rounded-full ring-2 ring-purple-200"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-bold text-gray-900">{teacher.name}</h3>
                      {getStatusBadge(teacher.status)}
                    </div>
                    <p className="text-sm text-gray-600">{teacher.email}</p>
                    <p className="text-sm text-purple-600 font-medium mt-1">{teacher.specialty}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        <span className="text-sm text-gray-600">{teacher.courses} курсов</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <span className="text-sm text-gray-600">{teacher.students} студентов</span>
                      </div>
                      {teacher.rating > 0 && (
                        <div className="flex items-center space-x-1">
                          <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                          <span className="text-sm font-semibold text-gray-900">{teacher.rating}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleViewTeacher(teacher)}
                    className="btn-secondary"
                  >
                    Просмотр
                  </button>
                  <button className="btn-primary">Редактировать</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTeachers.length === 0 && (
          <div className="card text-center py-12">
            <p className="text-gray-500">Преподаватели не найдены</p>
          </div>
        )}
      </main>

      {/* Add Teacher Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Добавить преподавателя</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleAddTeacher} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ФИО преподавателя *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTeacher.name}
                    onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
                    placeholder="Например: Азамат Токтомушев"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={newTeacher.email}
                    onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })}
                    placeholder="email@example.kg"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    value={newTeacher.phone}
                    onChange={(e) => setNewTeacher({ ...newTeacher, phone: e.target.value })}
                    placeholder="+996 XXX XX XX XX"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Специализация *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTeacher.specialty}
                    onChange={(e) => setNewTeacher({ ...newTeacher, specialty: e.target.value })}
                    placeholder="Например: Python, Data Science"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    О преподавателе
                  </label>
                  <textarea
                    value={newTeacher.bio}
                    onChange={(e) => setNewTeacher({ ...newTeacher, bio: e.target.value })}
                    rows={3}
                    placeholder="Краткое описание опыта и достижений..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 btn-secondary"
                  >
                    Отмена
                  </button>
                  <button type="submit" className="flex-1 btn-primary">
                    Добавить
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* View Teacher Modal */}
      {showViewModal && selectedTeacher && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Профиль преподавателя</h2>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="text-center mb-6">
                <img
                  src={selectedTeacher.avatar}
                  alt={selectedTeacher.name}
                  className="w-24 h-24 rounded-full ring-4 ring-purple-200 mx-auto mb-4"
                />
                <h3 className="text-xl font-bold text-gray-900">{selectedTeacher.name}</h3>
                <p className="text-purple-600 font-medium">{selectedTeacher.specialty}</p>
                <div className="mt-2">
                  {getStatusBadge(selectedTeacher.status)}
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 p-4 bg-purple-50 rounded-xl">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">{selectedTeacher.courses}</p>
                    <p className="text-xs text-gray-600">Курсов</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{selectedTeacher.students}</p>
                    <p className="text-xs text-gray-600">Студентов</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <p className="text-2xl font-bold text-yellow-600">{selectedTeacher.rating || '-'}</p>
                      {selectedTeacher.rating > 0 && (
                        <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      )}
                    </div>
                    <p className="text-xs text-gray-600">Рейтинг</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-gray-700">{selectedTeacher.email}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-gray-700">{selectedTeacher.phone}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-gray-700">Присоединился: {new Date(selectedTeacher.joinedAt).toLocaleDateString('ru-RU')}</span>
                  </div>
                </div>

                {selectedTeacher.bio && (
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-sm font-medium text-gray-700 mb-2">О преподавателе:</p>
                    <p className="text-sm text-gray-600">{selectedTeacher.bio}</p>
                  </div>
                )}

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowViewModal(false)}
                    className="flex-1 btn-secondary"
                  >
                    Закрыть
                  </button>
                  <button className="flex-1 btn-primary">
                    Редактировать
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
