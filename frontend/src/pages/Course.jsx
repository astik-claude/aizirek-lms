import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { coursesAPI } from '../services/api';
import Sidebar from '../components/Sidebar';

export default function Course() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const data = await coursesAPI.getById(id);
        setCourse(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-purple-50">
        <Sidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Загрузка курса...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="flex min-h-screen bg-purple-50">
        <Sidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-600">{error || 'Курс не найден'}</p>
          </div>
        </main>
      </div>
    );
  }

  const instructor = course.instructor || {};
  const instructorName = instructor.name || 'Преподаватель';
  const instructorAvatar = instructor.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(instructorName)}&background=7c3aed&color=fff`;
  const syllabus = course.syllabus || course.lessons || [];
  const progress = course.progress || 0;
  const studentsCount = course.studentsCount || 0;

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Course Header */}
        <div className="card mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h1>
              <p className="text-gray-600 mb-4">{course.description}</p>

              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-3">
                  <img
                    src={instructorAvatar}
                    alt={instructorName}
                    className="w-12 h-12 rounded-full ring-2 ring-purple-200"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{instructorName}</p>
                    <p className="text-sm text-gray-500">{instructor.title || 'Преподаватель'}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-yellow-400">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                  <span className="text-gray-700 font-semibold">{course.rating || 0}</span>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  <span>{studentsCount} студентов</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <div className="bg-gradient-to-r from-purple-500 to-lavender-500 text-white px-6 py-3 rounded-xl shadow-soft mb-2">
                <p className="text-sm">Ваш прогресс</p>
                <p className="text-3xl font-bold">{progress}%</p>
              </div>
              <div className="text-sm text-gray-500">Завершено {Math.round(syllabus.length * progress / 100)} из {syllabus.length} уроков</div>
            </div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-purple-500 to-lavender-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Course Content */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Программа курса</h2>

              <div className="space-y-4">
                {syllabus.length > 0 ? syllabus.map((week, weekIndex) => (
                  <div key={week.id} className="border-2 border-gray-200 rounded-xl overflow-hidden">
                    <button className="w-full px-6 py-4 bg-gradient-to-r from-purple-50 to-lavender-50 flex items-center justify-between hover:from-purple-100 hover:to-lavender-100 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-lavender-500 rounded-lg flex items-center justify-center text-white font-bold">
                          {weekIndex + 1}
                        </div>
                        <div className="text-left">
                          <h3 className="font-bold text-gray-900">{week.title}</h3>
                          <p className="text-sm text-gray-500">{week.topics.length} материалов</p>
                        </div>
                      </div>
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    <div className="divide-y divide-gray-200">
                      {week.topics.map((topic) => (
                        <div
                          key={topic.id}
                          className="px-6 py-4 hover:bg-purple-50 transition-colors cursor-pointer flex items-center justify-between"
                        >
                          <div className="flex items-center space-x-4 flex-1">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              topic.completed ? 'bg-green-100' : 'bg-gray-100'
                            }`}>
                              {topic.completed ? (
                                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              ) : (
                                {
                                  'video': (
                                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                  ),
                                  'reading': (
                                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                  ),
                                  'quiz': (
                                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                    </svg>
                                  ),
                                  'assignment': (
                                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                  )
                                }[topic.type]
                              )}
                            </div>

                            <div className="flex-1">
                              <p className={`font-medium ${topic.completed ? 'text-gray-900' : 'text-gray-700'}`}>
                                {topic.title}
                              </p>
                              <p className="text-sm text-gray-500">
                                {topic.duration || topic.questions ? (
                                  topic.duration ? topic.duration : `${topic.questions} вопросов`
                                ) : (
                                  `До ${topic.maxScore} баллов`
                                )}
                              </p>
                            </div>
                          </div>

                          {!topic.completed && (
                            <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-lavender-500 text-white rounded-lg hover:from-purple-600 hover:to-lavender-600 transition-colors text-sm font-medium">
                              Начать
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-8 text-gray-500">
                    Программа курса пока не добавлена
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Instructor */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">О преподавателе</h3>
              <div className="text-center mb-4">
                <img
                  src={instructorAvatar}
                  alt={instructorName}
                  className="w-24 h-24 rounded-full mx-auto mb-3 ring-4 ring-purple-100"
                />
                <h4 className="font-bold text-gray-900">{instructorName}</h4>
                <p className="text-sm text-purple-600 mb-2">{instructor.title || 'Преподаватель'}</p>
                <p className="text-sm text-gray-600">{instructor.bio || ''}</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Быстрые действия</h3>
              <div className="space-y-3">
                <button className="w-full btn-primary flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span>Задать вопрос</span>
                </button>

                <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span>Материалы</span>
                </button>

                <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span>Мои оценки</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
