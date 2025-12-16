import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function CreateQuiz() {
  const navigate = useNavigate();
  const [quizData, setQuizData] = useState({
    title: '',
    description: '',
    courseId: '',
    duration: 30,
    passingScore: 70,
    attempts: 3,
    type: 'graded',
    shuffleQuestions: true,
    shuffleAnswers: true,
    showResults: 'after_completion',
    allowReview: true,
  });

  const [questions, setQuestions] = useState([
    {
      id: Date.now(),
      type: 'single_choice',
      question: '',
      points: 5,
      options: [
        { id: 'a', text: '', correct: false },
        { id: 'b', text: '', correct: false },
        { id: 'c', text: '', correct: false },
        { id: 'd', text: '', correct: false },
      ],
    },
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: Date.now(),
        type: 'single_choice',
        question: '',
        points: 5,
        options: [
          { id: 'a', text: '', correct: false },
          { id: 'b', text: '', correct: false },
        ],
      },
    ]);
  };

  const removeQuestion = (id) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestion = (id, field, value) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, [field]: value } : q))
    );
  };

  const addOption = (questionId) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          const newOptionId = String.fromCharCode(97 + q.options.length);
          return {
            ...q,
            options: [...q.options, { id: newOptionId, text: '', correct: false }],
          };
        }
        return q;
      })
    );
  };

  const removeOption = (questionId, optionId) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          return { ...q, options: q.options.filter((o) => o.id !== optionId) };
        }
        return q;
      })
    );
  };

  const updateOption = (questionId, optionId, field, value) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          return {
            ...q,
            options: q.options.map((o) =>
              o.id === optionId ? { ...o, [field]: value } : o
            ),
          };
        }
        return q;
      })
    );
  };

  const handleSubmit = () => {
    console.log('Создание теста:', { ...quizData, questions });
    alert('Тест успешно создан! (mock)');
    navigate('/teacher');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <button onClick={() => navigate('/teacher')} className="text-primary-600 hover:text-primary-700 mb-2">
                ← Назад к панели преподавателя
              </button>
              <h1 className="text-3xl font-bold text-gray-900">Создать тест</h1>
            </div>

            {/* Основная информация */}
            <div className="card mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Основная информация</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Название теста</label>
                  <input
                    type="text"
                    value={quizData.title}
                    onChange={(e) => setQuizData({ ...quizData, title: e.target.value })}
                    placeholder="Введите название теста"
                    className="input w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Описание</label>
                  <textarea
                    value={quizData.description}
                    onChange={(e) => setQuizData({ ...quizData, description: e.target.value })}
                    rows={3}
                    placeholder="Краткое описание теста"
                    className="input w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Длительность (минуты)</label>
                    <input
                      type="number"
                      value={quizData.duration}
                      onChange={(e) => setQuizData({ ...quizData, duration: parseInt(e.target.value) })}
                      className="input w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Проходной балл (%)</label>
                    <input
                      type="number"
                      value={quizData.passingScore}
                      onChange={(e) => setQuizData({ ...quizData, passingScore: parseInt(e.target.value) })}
                      min="0"
                      max="100"
                      className="input w-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Количество попыток</label>
                    <input
                      type="number"
                      value={quizData.attempts}
                      onChange={(e) => setQuizData({ ...quizData, attempts: parseInt(e.target.value) })}
                      min="1"
                      className="input w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Тип теста</label>
                    <select
                      value={quizData.type}
                      onChange={(e) => setQuizData({ ...quizData, type: e.target.value })}
                      className="input w-full"
                    >
                      <option value="graded">Оцениваемый</option>
                      <option value="practice">Тренировочный</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Настройки */}
            <div className="card mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Настройки</h2>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={quizData.shuffleQuestions}
                    onChange={(e) => setQuizData({ ...quizData, shuffleQuestions: e.target.checked })}
                    className="rounded text-primary-600 mr-3"
                  />
                  <span className="text-sm text-gray-700">Перемешивать вопросы</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={quizData.shuffleAnswers}
                    onChange={(e) => setQuizData({ ...quizData, shuffleAnswers: e.target.checked })}
                    className="rounded text-primary-600 mr-3"
                  />
                  <span className="text-sm text-gray-700">Перемешивать варианты ответов</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={quizData.allowReview}
                    onChange={(e) => setQuizData({ ...quizData, allowReview: e.target.checked })}
                    className="rounded text-primary-600 mr-3"
                  />
                  <span className="text-sm text-gray-700">Разрешить просмотр после завершения</span>
                </label>
              </div>
            </div>

            {/* Вопросы */}
            <div className="card mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Вопросы</h2>
                <button onClick={addQuestion} className="btn-secondary flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>Добавить вопрос</span>
                </button>
              </div>

              <div className="space-y-6">
                {questions.map((question, qIndex) => (
                  <div key={question.id} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">Вопрос {qIndex + 1}</h3>
                      {questions.length > 1 && (
                        <button
                          onClick={() => removeQuestion(question.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Текст вопроса</label>
                          <textarea
                            value={question.question}
                            onChange={(e) => updateQuestion(question.id, 'question', e.target.value)}
                            rows={2}
                            placeholder="Введите текст вопроса"
                            className="input w-full"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Тип</label>
                          <select
                            value={question.type}
                            onChange={(e) => updateQuestion(question.id, 'type', e.target.value)}
                            className="input w-full"
                          >
                            <option value="single_choice">Один вариант</option>
                            <option value="multiple_choice">Несколько вариантов</option>
                            <option value="true_false">Правда/Ложь</option>
                            <option value="text_input">Текстовый ввод</option>
                          </select>
                        </div>
                      </div>

                      {(question.type === 'single_choice' || question.type === 'multiple_choice') && (
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <label className="text-sm font-medium text-gray-700">Варианты ответов</label>
                            <button
                              onClick={() => addOption(question.id)}
                              className="text-sm text-primary-600 hover:text-primary-700"
                            >
                              + Добавить вариант
                            </button>
                          </div>
                          <div className="space-y-2">
                            {question.options.map((option) => (
                              <div key={option.id} className="flex items-center space-x-2">
                                <input
                                  type={question.type === 'single_choice' ? 'radio' : 'checkbox'}
                                  name={`question-${question.id}`}
                                  checked={option.correct}
                                  onChange={(e) =>
                                    updateOption(question.id, option.id, 'correct', e.target.checked)
                                  }
                                  className="text-primary-600"
                                />
                                <input
                                  type="text"
                                  value={option.text}
                                  onChange={(e) =>
                                    updateOption(question.id, option.id, 'text', e.target.value)
                                  }
                                  placeholder={`Вариант ${option.id.toUpperCase()}`}
                                  className="input flex-1"
                                />
                                {question.options.length > 2 && (
                                  <button
                                    onClick={() => removeOption(question.id, option.id)}
                                    className="text-red-600 hover:text-red-700"
                                  >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2">
                        <div>
                          <label className="text-sm font-medium text-gray-700 mr-2">Баллы:</label>
                          <input
                            type="number"
                            value={question.points}
                            onChange={(e) => updateQuestion(question.id, 'points', parseInt(e.target.value))}
                            min="1"
                            className="input w-20"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Кнопки */}
            <div className="flex gap-4">
              <button onClick={() => navigate('/teacher')} className="btn-secondary flex-1">
                Отмена
              </button>
              <button onClick={handleSubmit} className="btn-primary flex-1">
                Создать тест
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
