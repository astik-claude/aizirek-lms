import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { courses, assignments } from '../data/mockData';

// Функция для создания детальной информации о курсе
const getCourseDetailById = (courseId) => {
  const baseCourse = courses.find(c => c.id === parseInt(courseId));
  if (!baseCourse) return null;

  return {
    ...baseCourse,
    coverImage: baseCourse.image,
    totalHours: parseInt(baseCourse.duration) * 5 || 40,
    language: 'Русский',
    price: 15000,
    reviews: Math.floor(baseCourse.students / 5),
    lastUpdated: '15.10.2024',
    progress: {
      completedLessons: Math.floor(baseCourse.lessons * (baseCourse.progress / 100)),
      totalLessons: baseCourse.lessons,
      completedPercentage: baseCourse.progress,
      currentSection: 2,
      currentTopic: 3,
      timeSpent: 8.5,
    },
    instructor: {
      id: 1,
      name: baseCourse.instructor,
      avatar: `https://api.dicebear.com/7.x/shapes/svg?seed=${baseCourse.instructor}`,
      bio: 'Опытный преподаватель с многолетним стажем.',
      rating: baseCourse.rating,
      students: baseCourse.students,
    },
    learningOutcomes: [
      'Освоите основные концепции курса',
      'Научитесь применять знания на практике',
      'Получите навыки работы с инструментами',
      'Сможете создавать собственные проекты',
    ],
    requirements: [
      'Базовые знания компьютера',
      'Желание учиться',
      'Стабильное интернет-соединение',
    ],
    sections: [
      {
        id: 1,
        title: 'Введение',
        description: 'Знакомство с курсом',
        duration: '2 часа',
        topics: [
          { id: 1, title: 'Введение в курс', type: 'video', duration: '15 мин', completed: true },
          { id: 2, title: 'Установка инструментов', type: 'video', duration: '20 мин', completed: true },
        ],
      },
      {
        id: 2,
        title: 'Основы',
        description: 'Изучение основных концепций',
        duration: '5 часов',
        topics: [
          { id: 3, title: 'Базовые понятия', type: 'video', duration: '25 мин', completed: true },
          { id: 4, title: 'Практическое задание', type: 'assignment', duration: '1 час', completed: false, current: true },
        ],
      },
    ],
    enrolledStudents: [],
    recentReviews: [
      {
        id: 1,
        author: 'Айгуль Омурова',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aigul',
        rating: 5,
        date: '10.10.2024',
        text: 'Отличный курс! Все объясняется очень понятно и доступно.',
      },
    ],
    stats: {
      totalEnrollments: baseCourse.students,
      activeStudents: Math.floor(baseCourse.students * 0.7),
      completionRate: 78,
      averageRating: baseCourse.rating,
      totalRevenue: baseCourse.students * 15000,
    },
  };
};

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const course = getCourseDetailById(id);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return '🎥';
      case 'quiz': return '📝';
      case 'assignment': return '📋';
      case 'text': return '📄';
      default: return '📚';
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Описание курса */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">О курсе</h2>
        <p className="text-gray-600 leading-relaxed">{course.description}</p>
      </div>

      {/* Что изучите */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Что вы изучите</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {course.learningOutcomes.map((outcome, index) => (
            <div key={index} className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">✓</span>
              <span className="text-gray-700">{outcome}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Требования */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Требования</h2>
        <ul className="space-y-2">
          {course.requirements.map((requirement, index) => (
            <li key={index} className="flex items-start gap-2 text-gray-700">
              <span className="text-gray-400">•</span>
              {requirement}
            </li>
          ))}
        </ul>
      </div>

      {/* Преподаватель */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Преподаватель</h2>
        <div className="flex items-start gap-4">
          <img
            src={course.instructor.avatar}
            alt={course.instructor.name}
            className="w-20 h-20 rounded-full"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">{course.instructor.name}</h3>
            <p className="text-gray-600 mt-1">{course.instructor.bio}</p>
            <div className="flex gap-6 mt-3 text-sm text-gray-500">
              <span>⭐ {course.instructor.rating} рейтинг</span>
              <span>👥 {course.instructor.students} студентов</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCurriculum = () => (
    <div className="space-y-4">
      {course.sections.map((section) => (
        <div key={section.id} className="card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">{section.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{section.description}</p>
            </div>
            <span className="text-sm text-gray-500 whitespace-nowrap ml-4">{section.duration}</span>
          </div>

          <div className="space-y-2">
            {section.topics.map((topic) => (
              <div
                key={topic.id}
                className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                  topic.completed
                    ? 'bg-green-50 border-green-200'
                    : topic.current
                    ? 'bg-primary-50 border-primary-200'
                    : 'bg-white border-gray-200 hover:border-primary-300'
                } ${!section.locked && 'cursor-pointer'}`}
                onClick={() => !section.locked && console.log('Open topic', topic.id)}
              >
                <div className="flex items-center gap-3 flex-1">
                  <span className="text-2xl">{getTypeIcon(topic.type)}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${topic.completed ? 'text-green-700' : topic.current ? 'text-primary-700' : 'text-gray-900'}`}>
                        {topic.title}
                      </span>
                      {topic.completed && <span className="text-green-600 text-sm">✓</span>}
                      {topic.current && <span className="px-2 py-0.5 bg-primary-500 text-white text-xs rounded-full">Текущий</span>}
                    </div>
                    <div className="flex gap-3 text-sm text-gray-500 mt-1">
                      <span>{topic.duration}</span>
                      {topic.type === 'quiz' && topic.score && (
                        <span className="text-green-600">Оценка: {topic.score}/{topic.maxScore}</span>
                      )}
                      {topic.type === 'assignment' && topic.deadline && (
                        <span className="text-orange-600">Дедлайн: {topic.deadline}</span>
                      )}
                    </div>
                  </div>
                </div>
                {section.locked && (
                  <span className="text-gray-400">🔒</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderReviews = () => (
    <div className="space-y-6">
      {/* Общая статистика */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-primary-600">{course.rating}</div>
            <div className="text-yellow-400 text-2xl mt-2">★★★★★</div>
            <div className="text-gray-600 mt-2">{course.reviews} отзывов</div>
          </div>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star) => (
              <div key={star} className="flex items-center gap-2">
                <span className="w-12 text-sm text-gray-600">{star} ★</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full"
                    style={{ width: `${star === 5 ? 75 : star === 4 ? 20 : 5}%` }}
                  ></div>
                </div>
                <span className="w-12 text-sm text-gray-600 text-right">
                  {star === 5 ? '75%' : star === 4 ? '20%' : '5%'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Отзывы */}
      {course.recentReviews.map((review) => (
        <div key={review.id} className="card">
          <div className="flex items-start gap-4">
            <img
              src={review.avatar}
              alt={review.author}
              className="w-12 h-12 rounded-full"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-gray-900">{review.author}</h4>
                <span className="text-sm text-gray-500">{review.date}</span>
              </div>
              <div className="text-yellow-400 my-2">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
              <p className="text-gray-700">{review.text}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderAssignments = () => {
    const courseAssignments = assignments.filter(a => a.courseId === parseInt(id));

    const getStatusBadge = (status) => {
      const badges = {
        pending: { text: 'Ожидает выполнения', color: 'bg-yellow-100 text-yellow-800' },
        submitted: { text: 'Отправлено', color: 'bg-blue-100 text-blue-800' },
        graded: { text: 'Оценено', color: 'bg-green-100 text-green-800' },
        overdue: { text: 'Просрочено', color: 'bg-red-100 text-red-800' },
      };
      return badges[status] || badges.pending;
    };

    if (courseAssignments.length === 0) {
      return (
        <div className="card text-center py-12">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p className="text-gray-600">В этом курсе пока нет заданий</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {courseAssignments.map((assignment) => {
          const badge = getStatusBadge(assignment.status);
          return (
            <div key={assignment.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{assignment.title}</h3>
                  <p className="text-gray-600 text-sm">{assignment.description}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-4 ${badge.color}`}>
                  {badge.text}
                </span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Срок: {assignment.dueDate}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Макс. балл: {assignment.maxScore}</span>
                  </div>
                  {assignment.score !== undefined && (
                    <div className="flex items-center space-x-2 font-semibold text-primary-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                      <span>Ваша оценка: {assignment.score}/{assignment.maxScore}</span>
                    </div>
                  )}
                </div>

                {assignment.status === 'pending' || assignment.status === 'overdue' ? (
                  <button className="btn-primary text-sm">
                    Приступить
                  </button>
                ) : assignment.status === 'submitted' ? (
                  <button className="btn-secondary text-sm" disabled>
                    На проверке
                  </button>
                ) : (
                  <button className="btn-secondary text-sm">
                    Просмотреть
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <div className="card text-center py-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Курс не найден</h2>
              <p className="text-gray-600 mb-6">К сожалению, запрошенный курс не существует.</p>
              <button onClick={() => navigate('/dashboard')} className="btn-primary">
                Вернуться к курсам
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          {/* Хлебные крошки */}
          <div className="mb-6 flex items-center gap-2 text-sm text-gray-600">
            <button onClick={() => navigate('/dashboard')} className="hover:text-primary-600">Главная</button>
            <span>/</span>
            <button onClick={() => navigate('/dashboard')} className="hover:text-primary-600">Мои курсы</button>
            <span>/</span>
            <span className="text-gray-900">{course.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Основной контент */}
            <div className="lg:col-span-2">
              {/* Заголовок курса */}
              <div className="card mb-6">
                <img
                  src={course.coverImage}
                  alt={course.title}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>

                {/* Метаинформация */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
                  <span className="flex items-center gap-1">
                    <span className="font-semibold">Категория:</span> {course.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="font-semibold">Уровень:</span> {course.level}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="font-semibold">Длительность:</span> {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="font-semibold">Язык:</span> {course.language}
                  </span>
                </div>

                {/* Прогресс (если есть) */}
                {course.progress.completedPercentage > 0 && (
                  <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-semibold text-primary-700">Ваш прогресс</span>
                      <span className="text-sm font-semibold text-primary-700">
                        {course.progress.completedPercentage}%
                      </span>
                    </div>
                    <div className="bg-white rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-primary-500 h-2 rounded-full transition-all"
                        style={{ width: `${course.progress.completedPercentage}%` }}
                      ></div>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      {course.progress.completedLessons} из {course.progress.totalLessons} уроков завершено
                    </div>
                  </div>
                )}

                {/* Статистика */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-primary-600">⭐ {course.rating}</div>
                    <div className="text-xs text-gray-600 mt-1">Рейтинг</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-primary-600">👥 {course.students}</div>
                    <div className="text-xs text-gray-600 mt-1">Студентов</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-primary-600">⏱️ {course.totalHours}ч</div>
                    <div className="text-xs text-gray-600 mt-1">Материалов</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-primary-600">📚 {course.sections.length}</div>
                    <div className="text-xs text-gray-600 mt-1">Разделов</div>
                  </div>
                </div>
              </div>

              {/* Вкладки */}
              <div className="mb-6">
                <div className="border-b border-gray-200">
                  <div className="flex gap-8">
                    {[
                      { id: 'overview', label: 'Обзор' },
                      { id: 'curriculum', label: 'Программа курса' },
                      { id: 'assignments', label: 'Задания' },
                      { id: 'reviews', label: 'Отзывы' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`pb-4 px-2 font-medium transition-colors border-b-2 ${
                          activeTab === tab.id
                            ? 'border-primary-500 text-primary-600'
                            : 'border-transparent text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Контент вкладок */}
              <div>
                {activeTab === 'overview' && renderOverview()}
                {activeTab === 'curriculum' && renderCurriculum()}
                {activeTab === 'assignments' && renderAssignments()}
                {activeTab === 'reviews' && renderReviews()}
              </div>
            </div>

            {/* Боковая панель */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                {/* Карточка действий */}
                <div className="card">
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-primary-600 mb-1">
                      {course.price.toLocaleString()} с
                    </div>
                    <div className="text-sm text-gray-600">за весь курс</div>
                  </div>

                  {course.progress.completedPercentage > 0 ? (
                    <button className="btn-primary w-full mb-3">
                      Продолжить обучение
                    </button>
                  ) : (
                    <button className="btn-primary w-full mb-3">
                      Записаться на курс
                    </button>
                  )}

                  <button className="btn-secondary w-full">
                    Добавить в избранное
                  </button>
                </div>

                {/* Включает */}
                <div className="card">
                  <h3 className="font-bold text-gray-900 mb-4">Этот курс включает:</h3>
                  <div className="space-y-3 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <span>🎥</span>
                      <span>{course.totalHours} часов видео</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>📝</span>
                      <span>Практические задания</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>📄</span>
                      <span>Доп. материалы</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>🏆</span>
                      <span>Сертификат об окончании</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>♾️</span>
                      <span>Пожизненный доступ</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>💬</span>
                      <span>Поддержка преподавателя</span>
                    </div>
                  </div>
                </div>

                {/* Студенты */}
                {course.enrolledStudents && course.enrolledStudents.length > 0 && (
                  <div className="card">
                    <h3 className="font-bold text-gray-900 mb-4">Недавние студенты</h3>
                    <div className="space-y-3">
                      {course.enrolledStudents.slice(0, 3).map((student) => (
                        <div key={student.id} className="flex items-center gap-3">
                          <img
                            src={student.avatar}
                            alt={student.name}
                            className="w-10 h-10 rounded-full"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 truncate">{student.name}</div>
                            <div className="text-xs text-gray-500">{student.lastActivity}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
