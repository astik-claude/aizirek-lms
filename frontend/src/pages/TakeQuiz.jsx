import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { activeQuizAttempt } from '../data/quizMockData';

export default function TakeQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(activeQuizAttempt.timeRemaining);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  // Таймер
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleNext = () => {
    if (currentQuestion < activeQuizAttempt.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Отправка ответов:', answers);
    navigate(`/quiz/${id}/result/${activeQuizAttempt.attemptId}`);
  };

  const question = activeQuizAttempt.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / activeQuizAttempt.questions.length) * 100;

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = activeQuizAttempt.questions.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Прохождение теста</h1>
            <p className="text-sm text-gray-600">
              Вопрос {currentQuestion + 1} из {totalQuestions}
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Отвечено</div>
              <div className="text-lg font-bold text-purple-600">
                {answeredCount}/{totalQuestions}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Осталось времени</div>
              <div className={`text-lg font-bold ${
                timeRemaining < 300 ? 'text-red-600' : 'text-gray-900'
              }`}>
                {formatTime(timeRemaining)}
              </div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 h-1">
          <div
            className="bg-gradient-to-r from-purple-500 to-lavender-500 h-1 transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="card mb-6">
          {/* Question */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900 flex-1">
                {question.question}
              </h2>
              <span className="ml-4 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                {question.points} баллов
              </span>
            </div>

            {/* Answer options */}
            <div className="space-y-3">
              {question.type === 'single_choice' && (
                <>
                  {question.options.map((option) => (
                    <label
                      key={option.id}
                      className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        answers[question.id] === option.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        checked={answers[question.id] === option.id}
                        onChange={() => handleAnswerChange(question.id, option.id)}
                        className="w-5 h-5 text-purple-600 mr-4"
                      />
                      <span className="text-gray-900">{option.text}</span>
                    </label>
                  ))}
                </>
              )}

              {question.type === 'multiple_choice' && (
                <>
                  {question.options.map((option) => {
                    const selectedAnswers = answers[question.id] || [];
                    const isSelected = selectedAnswers.includes(option.id);

                    return (
                      <label
                        key={option.id}
                        className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          isSelected
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            if (e.target.checked) {
                              handleAnswerChange(question.id, [...selectedAnswers, option.id]);
                            } else {
                              handleAnswerChange(
                                question.id,
                                selectedAnswers.filter((id) => id !== option.id)
                              );
                            }
                          }}
                          className="w-5 h-5 text-purple-600 rounded mr-4"
                        />
                        <span className="text-gray-900">{option.text}</span>
                      </label>
                    );
                  })}
                </>
              )}

              {question.type === 'true_false' && (
                <>
                  <label
                    className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      answers[question.id] === true
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      checked={answers[question.id] === true}
                      onChange={() => handleAnswerChange(question.id, true)}
                      className="w-5 h-5 text-purple-600 mr-4"
                    />
                    <span className="text-gray-900">Правда</span>
                  </label>
                  <label
                    className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      answers[question.id] === false
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      checked={answers[question.id] === false}
                      onChange={() => handleAnswerChange(question.id, false)}
                      className="w-5 h-5 text-purple-600 mr-4"
                    />
                    <span className="text-gray-900">Ложь</span>
                  </label>
                </>
              )}

              {question.type === 'text_input' && (
                <input
                  type="text"
                  value={answers[question.id] || ''}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  placeholder="Введите ваш ответ"
                  className="input w-full text-lg"
                />
              )}
            </div>
          </div>
        </div>

        {/* Question navigator */}
        <div className="card mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Навигация по вопросам</h3>
          <div className="grid grid-cols-10 gap-2">
            {activeQuizAttempt.questions.map((q, index) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(index)}
                className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                  index === currentQuestion
                    ? 'bg-purple-600 text-white'
                    : answers[q.id] !== undefined
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Назад
          </button>

          {currentQuestion < totalQuestions - 1 ? (
            <button onClick={handleNext} className="btn-primary flex-1">
              Следующий вопрос →
            </button>
          ) : (
            <button
              onClick={() => setShowSubmitConfirm(true)}
              className="btn-primary flex-1"
            >
              Завершить тест
            </button>
          )}
        </div>
      </main>

      {/* Submit confirmation modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Завершить тест?</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                Вы ответили на {answeredCount} из {totalQuestions} вопросов.
              </p>
              {answeredCount < totalQuestions && (
                <p className="text-orange-600 font-semibold">
                  ⚠️ У вас есть неотвеченные вопросы!
                </p>
              )}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className="btn-secondary flex-1"
              >
                Отмена
              </button>
              <button onClick={handleSubmit} className="btn-primary flex-1">
                Завершить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
