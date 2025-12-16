import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { quizResult } from '../data/quizMockData';

export default function QuizResult() {
  const { quizId, attemptId } = useParams();
  const navigate = useNavigate();
  const result = quizResult;

  const getScoreColor = () => {
    if (result.percentage >= 90) return 'text-green-600';
    if (result.percentage >= 70) return 'text-blue-600';
    if (result.percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = () => {
    if (result.percentage >= 90) return 'bg-green-50 border-green-200';
    if (result.percentage >= 70) return 'bg-blue-50 border-blue-200';
    if (result.percentage >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-6">
              <button onClick={() => navigate('/dashboard')} className="text-primary-600 hover:text-primary-700 mb-2">
                ← Вернуться к курсам
              </button>
              <h1 className="text-3xl font-bold text-gray-900">{result.quizTitle}</h1>
              <p className="text-gray-600 mt-2">Результаты попытки</p>
            </div>

            {/* Score card */}
            <div className={`card mb-6 border-2 ${getScoreBgColor()}`}>
              <div className="text-center py-6">
                {result.passed ? (
                  <div className="mb-4">
                    <div className="text-6xl mb-2">🎉</div>
                    <h2 className="text-2xl font-bold text-gray-900">Поздравляем!</h2>
                    <p className="text-gray-700">Вы успешно прошли тест</p>
                  </div>
                ) : (
                  <div className="mb-4">
                    <div className="text-6xl mb-2">📝</div>
                    <h2 className="text-2xl font-bold text-gray-900">Тест завершен</h2>
                    <p className="text-gray-700">К сожалению, проходной балл не набран</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center">
                    <div className={`text-4xl font-bold ${getScoreColor()}`}>
                      {result.score}
                    </div>
                    <div className="text-sm text-gray-600">из {result.maxScore} баллов</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-4xl font-bold ${getScoreColor()}`}>
                      {result.percentage}%
                    </div>
                    <div className="text-sm text-gray-600">Процент</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900">
                      {result.correctAnswers}/{result.totalQuestions}
                    </div>
                    <div className="text-sm text-gray-600">Правильных ответов</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900">
                      {result.timeSpent}
                    </div>
                    <div className="text-sm text-gray-600">Минут потрачено</div>
                  </div>
                </div>

                {!result.passed && (
                  <div className="mt-6 p-4 bg-white rounded-xl">
                    <p className="text-gray-700">
                      Проходной балл: <span className="font-bold">{result.passingScore}%</span>
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Вам нужно еще {result.passingScore - result.percentage}% для успешной сдачи
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Detailed results */}
            <div className="card mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Подробные результаты</h2>

              <div className="space-y-6">
                {result.questions.map((question, index) => (
                  <div
                    key={question.id}
                    className={`border-2 rounded-xl p-4 ${
                      question.isCorrect
                        ? 'border-green-200 bg-green-50'
                        : 'border-red-200 bg-red-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3 flex-1">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          question.isCorrect
                            ? 'bg-green-500 text-white'
                            : 'bg-red-500 text-white'
                        }`}>
                          {question.isCorrect ? '✓' : '✗'}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-2">
                            Вопрос {index + 1}: {question.question}
                          </h3>

                          {question.type === 'single_choice' && (
                            <div className="space-y-2">
                              {question.options.map((option) => (
                                <div
                                  key={option.id}
                                  className={`p-2 rounded-lg ${
                                    option.correct
                                      ? 'bg-green-100 border border-green-300'
                                      : question.userAnswer === option.id
                                      ? 'bg-red-100 border border-red-300'
                                      : 'bg-white'
                                  }`}
                                >
                                  <div className="flex items-center gap-2">
                                    {option.correct && (
                                      <span className="text-green-600 font-semibold">✓</span>
                                    )}
                                    {question.userAnswer === option.id && !option.correct && (
                                      <span className="text-red-600 font-semibold">✗</span>
                                    )}
                                    <span className={option.correct ? 'font-semibold' : ''}>
                                      {option.text}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {question.type === 'multiple_choice' && (
                            <div className="space-y-2">
                              {question.options.map((option) => (
                                <div
                                  key={option.id}
                                  className={`p-2 rounded-lg ${
                                    option.correct
                                      ? 'bg-green-100 border border-green-300'
                                      : question.userAnswer.includes(option.id)
                                      ? 'bg-red-100 border border-red-300'
                                      : 'bg-white'
                                  }`}
                                >
                                  <div className="flex items-center gap-2">
                                    {option.correct && (
                                      <span className="text-green-600 font-semibold">✓</span>
                                    )}
                                    {question.userAnswer.includes(option.id) && !option.correct && (
                                      <span className="text-red-600 font-semibold">✗</span>
                                    )}
                                    <span className={option.correct ? 'font-semibold' : ''}>
                                      {option.text}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {question.type === 'true_false' && (
                            <div className="space-y-2">
                              <div className="text-sm">
                                <span className="font-semibold">Ваш ответ: </span>
                                <span className={question.isCorrect ? 'text-green-600' : 'text-red-600'}>
                                  {question.userAnswer ? 'Правда' : 'Ложь'}
                                </span>
                              </div>
                              {!question.isCorrect && (
                                <div className="text-sm">
                                  <span className="font-semibold">Правильный ответ: </span>
                                  <span className="text-green-600">
                                    {question.correctAnswer ? 'Правда' : 'Ложь'}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}

                          {question.explanation && !question.isCorrect && (
                            <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                              <div className="text-sm font-semibold text-blue-900 mb-1">💡 Пояснение:</div>
                              <p className="text-sm text-blue-800">{question.explanation}</p>
                            </div>
                          )}
                        </div>
                      </div>
                      <span className={`ml-4 px-3 py-1 rounded-full text-sm font-semibold ${
                        question.isCorrect
                          ? 'bg-green-200 text-green-800'
                          : 'bg-red-200 text-red-800'
                      }`}>
                        {question.isCorrect ? question.points : 0} / {question.points}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="btn-secondary flex-1"
              >
                Вернуться к курсам
              </button>
              {!result.passed && (
                <button
                  onClick={() => navigate(`/quiz/${quizId}`)}
                  className="btn-primary flex-1"
                >
                  Попробовать снова
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
