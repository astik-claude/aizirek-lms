import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import OrgAdminSidebar from '../../components/OrgAdminSidebar';
import { getOrganizationById } from '../../data/organizationMockData';

export default function OrgAdminStudents() {
  const { user } = useAuth();
  const organization = user?.organizationId ? getOrganizationById(user.organizationId) : null;
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCourse, setFilterCourse] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock-данные студентов с кыргызскими именами
  const students = [
    {
      id: 1,
      name: 'Айбек Турсунов',
      email: 'aibek.tursunov@mail.kg',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aibek',
      courses: ['Python', 'Data Science'],
      enrolledCourses: 2,
      completedCourses: 1,
      averageGrade: 92,
      progress: 78,
      joinedAt: '2024-09-01',
      status: 'active',
      lastActive: '2 часа назад',
    },
    {
      id: 2,
      name: 'Нургуль Асанова',
      email: 'nurgul.asanova@mail.kg',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Nurgul',
      courses: ['React', 'UX/UI Design'],
      enrolledCourses: 2,
      completedCourses: 0,
      averageGrade: 88,
      progress: 45,
      joinedAt: '2024-10-15',
      status: 'active',
      lastActive: '5 часов назад',
    },
    {
      id: 3,
      name: 'Темирлан Жапаров',
      email: 'temirlan.zhaparov@mail.kg',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Temirlan',
      courses: ['DevOps'],
      enrolledCourses: 1,
      completedCourses: 0,
      averageGrade: 76,
      progress: 30,
      joinedAt: '2024-11-01',
      status: 'active',
      lastActive: '1 день назад',
    },
    {
      id: 4,
      name: 'Айжан Бекмуратова',
      email: 'aizhan.bekmuratova@mail.kg',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aizhan',
      courses: ['Python', 'ML'],
      enrolledCourses: 2,
      completedCourses: 2,
      averageGrade: 95,
      progress: 100,
      joinedAt: '2024-08-15',
      status: 'completed',
      lastActive: '3 дня назад',
    },
    {
      id: 5,
      name: 'Бакыт Касымов',
      email: 'bakyt.kasymov@mail.kg',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Bakyt',
      courses: ['React'],
      enrolledCourses: 1,
      completedCourses: 0,
      averageGrade: 0,
      progress: 5,
      joinedAt: '2024-11-20',
      status: 'inactive',
      lastActive: '2 недели назад',
    },
    {
      id: 6,
      name: 'Гулназ Токтогулова',
      email: 'gulnaz.toktogu@mail.kg',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Gulnaz',
      courses: ['UX/UI Design', 'Маркетинг'],
      enrolledCourses: 2,
      completedCourses: 1,
      averageGrade: 89,
      progress: 67,
      joinedAt: '2024-09-10',
      status: 'active',
      lastActive: '30 минут назад',
    },
    {
      id: 7,
      name: 'Эрмек Сыдыков',
      email: 'ermek.sydykov@mail.kg',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Ermek',
      courses: ['Python', 'DevOps', 'ML'],
      enrolledCourses: 3,
      completedCourses: 1,
      averageGrade: 91,
      progress: 55,
      joinedAt: '2024-07-20',
      status: 'active',
      lastActive: '1 час назад',
    },
    {
      id: 8,
      name: 'Жылдыз Омурбекова',
      email: 'zhyldyz.omurbekova@mail.kg',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Zhyldyz',
      courses: ['React', 'Python'],
      enrolledCourses: 2,
      completedCourses: 1,
      averageGrade: 87,
      progress: 72,
      joinedAt: '2024-08-25',
      status: 'active',
      lastActive: '4 часа назад',
    },
  ];

  const coursesList = ['Python', 'React', 'UX/UI Design', 'DevOps', 'Data Science', 'ML', 'Маркетинг'];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = filterCourse === 'all' || student.courses.includes(filterCourse);
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
    return matchesSearch && matchesCourse && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      inactive: 'bg-gray-100 text-gray-600',
      completed: 'bg-blue-100 text-blue-700',
    };
    const labels = {
      active: 'Активный',
      inactive: 'Неактивный',
      completed: 'Завершил',
    };
    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const getGradeColor = (grade) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 75) return 'text-blue-600';
    if (grade >= 60) return 'text-yellow-600';
    return 'text-red-600';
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
                Студенты
              </h1>
              <p className="text-gray-600">
                Управление студентами {organization?.shortName}
              </p>
            </div>
            <button className="btn-primary flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Экспорт отчета</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">Всего студентов</p>
                <p className="text-3xl font-bold">{students.length}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">Активные</p>
                <p className="text-3xl font-bold">{students.filter(s => s.status === 'active').length}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Средний балл</p>
                <p className="text-3xl font-bold">
                  {Math.round(students.filter(s => s.averageGrade > 0).reduce((sum, s) => sum + s.averageGrade, 0) / students.filter(s => s.averageGrade > 0).length)}
                </p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium mb-1">Завершили курсы</p>
                <p className="text-3xl font-bold">{students.filter(s => s.status === 'completed').length}</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Поиск студентов..."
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

            {/* Course Filter */}
            <select
              value={filterCourse}
              onChange={(e) => setFilterCourse(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">Все курсы</option>
              {coursesList.map(course => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="all">Все статусы</option>
              <option value="active">Активные</option>
              <option value="inactive">Неактивные</option>
              <option value="completed">Завершили</option>
            </select>
          </div>
        </div>

        {/* Students List */}
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Студент
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Курсы
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Прогресс
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Средний балл
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Статус
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map(student => (
                <tr key={student.id} className="hover:bg-purple-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-10 h-10 rounded-full ring-2 ring-purple-100"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">{student.name}</p>
                        <p className="text-sm text-gray-500">{student.email}</p>
                        <p className="text-xs text-gray-400">{student.lastActive}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {student.courses.map(course => (
                        <span
                          key={course}
                          className="px-2 py-0.5 text-xs font-medium bg-purple-100 text-purple-700 rounded-full"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {student.completedCourses}/{student.enrolledCourses} завершено
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2 max-w-[100px]">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-lavender-500 h-2 rounded-full"
                          style={{ width: `${student.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-700 mt-1">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {student.averageGrade > 0 ? (
                      <span className={`text-lg font-bold ${getGradeColor(student.averageGrade)}`}>
                        {student.averageGrade}
                      </span>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {getStatusBadge(student.status)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">Студенты не найдены</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6">
          <p className="text-sm text-gray-600">
            Показано {filteredStudents.length} из {students.length} студентов
          </p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
              Назад
            </button>
            <button className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors">
              1
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
              2
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
              Вперед
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
