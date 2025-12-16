import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { quizDetail } from '../data/quizMockData';

export default function QuizDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const quiz = quizDetail;

  const handleStartQuiz = () => {
    console.log('Начало прохождения теста:', id);
    navigate(`/quiz/${id}/take`);
  };

  const totalPoints = quiz.questions.reduce((sum, q) => sum + q.points, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumbs */}
            <div className="mb-6 flex items-center gap-2 text-sm text-gray-600">
              <button onClick={() => navigate('/dashboard')} className="hover:text-primary-600">Главная</button>
              <span>/</span>
              <button onClick={() => navigate(`/courses/${quiz.courseId}`)} className="hover:text-primary-600">
                {quiz.courseName}
              </button>
              <span>/</span>
              <span className="text-gray-900">Тест</span>
            </div>

            {/* Header */}
            <div className="card mb-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{quiz.title}</h1>
                  <p className="text-gray-600">{quiz.description}</p>
                </div>
                <div className="ml-4">
                  <div className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-center">
                    <div className="text-2xl font-bold">{quiz.attemptsUsed}/{quiz.attempts}</div>
                    <div className="text-xs">Попыток</div>
                  </div>
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">{quiz.questionsCount}</div>
                  <div className="text-xs text-gray-600">Вопросов</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-xl">
                  <div className="text-2xl font-bold text-purple-600">{quiz.duration} мин</div>
                  <div className="text-xs text-gray-600">Время</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-xl">
                  <div className="text-2xl font-bold text-green-600">{quiz.passingScore}%</div>
                  <div className="text-xs text-gray-600">Проходной балл</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-xl">
                  <div className="text-2xl font-bold text-orange-600">{totalPoints}</div>
                  <div className="text-xs text-gray-600">Макс. баллов</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Instructions */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Инструкции</h2>
                  <div className="prose max-w-none text-gray-700 whitespace-pre-line">
                    {quiz.instructions}
                  </div>
                </div>

                {/* Previous attempts */}
                {quiz.attemptsUsed > 0 && (
                  <div className="card">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Предыдущие попытки</h2>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div>
                          <div className="font-semibold text-gray-900">Попытка 1</div>
                          <div className="text-sm text-gray-600">2 октября 2025, 14:30</div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">85%</div>
                          <div className="text-sm text-green-600">Зачтено</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Start button */}
                <div className="card bg-gradient-to-br from-purple-50 to-lavender-50">
                  <div className="text-center py-6">
                    {quiz.attemptsUsed < quiz.attempts ? (
                      <>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          Готовы начать?
                        </h3>
                        <p className="text-gray-600 mb-6">
                          У вас осталось {quiz.attempts - quiz.attemptsUsed} попыток
                        </p>
                        <button onClick={handleStartQuiz} className="btn-primary text-lg px-8 py-3">
                          Начать тест
                        </button>
                      </>
                    ) : (
                      <>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          Попытки исчерпаны
                        </h3>
                        <p className="text-gray-600">
                          Вы использовали все доступные попытки
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="space-y-6">
                  {/* Settings */}
                  <div className="card">
                    <h3 className="font-bold text-gray-900 mb-4">Настройки теста</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Попытки:</span>
                        <span className="font-semibold">{quiz.attempts}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Время:</span>
                        <span className="font-semibold">{quiz.timeLimit} минут</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Тип:</span>
                        <span className="font-semibold">
                          {quiz.type === 'graded' ? 'Оцениваемый' : 'Тренировочный'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Перемешивание:</span>
                        <span className="font-semibold">
                          {quiz.shuffleQuestions ? 'Да' : 'Нет'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Просмотр:</span>
                        <span className="font-semibold">
                          {quiz.allowReview ? 'Разрешен' : 'Запрещен'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="card bg-blue-50">
                    <h3 className="font-bold text-blue-900 mb-3">💡 Советы</h3>
                    <ul className="text-sm text-blue-800 space-y-2">
                      <li>• Убедитесь, что у вас стабильное интернет-соединение</li>
                      <li>• Отключите уведомления на время теста</li>
                      <li>• Внимательно читайте каждый вопрос</li>
                      <li>• Следите за оставшимся временем</li>
                    </ul>
                  </div>

                  {/* Availability */}
                  <div className="card">
                    <h3 className="font-bold text-gray-900 mb-3">Доступность</h3>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-600">Открыт:</span>
                        <div className="font-medium text-gray-900">
                          {new Date(quiz.availableFrom).toLocaleString('ru-RU')}
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-600">Закрыт:</span>
                        <div className="font-medium text-gray-900">
                          {new Date(quiz.availableTo).toLocaleString('ru-RU')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
