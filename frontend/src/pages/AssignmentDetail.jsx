import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { assignmentDetail } from '../data/assignmentsMockData';

export default function AssignmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [submitText, setSubmitText] = useState('');
  const assignment = assignmentDetail; // В реальном приложении: fetch by id

  const submission = assignment.studentSubmission;
  const hasSubmitted = submission && submission.status !== 'draft';
  const isGraded = submission && submission.status === 'graded';

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
  };

  const handleSubmit = () => {
    console.log('Сдача задания:', { files: selectedFiles, text: submitText });
    alert('Задание успешно сдано! (mock)');
    navigate('/dashboard');
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTimeRemaining = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due - now;

    if (diff < 0) return 'Просрочено';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `Осталось ${days} дн. ${hours} ч.`;
    return `Осталось ${hours} ч.`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            {/* Хлебные крошки */}
            <div className="mb-6 flex items-center gap-2 text-sm text-gray-600">
              <button onClick={() => navigate('/dashboard')} className="hover:text-primary-600">Главная</button>
              <span>/</span>
              <button onClick={() => navigate(`/courses/${assignment.courseId}`)} className="hover:text-primary-600">
                {assignment.courseName}
              </button>
              <span>/</span>
              <span className="text-gray-900">Задания</span>
            </div>

            {/* Заголовок */}
            <div className="card mb-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{assignment.title}</h1>
                  <p className="text-gray-600">{assignment.description}</p>
                </div>
                {isGraded && (
                  <div className="text-center ml-4">
                    <div className="text-4xl font-bold text-primary-600">{submission.score}</div>
                    <div className="text-sm text-gray-600">из {assignment.maxScore}</div>
                  </div>
                )}
              </div>

              {/* Метаинформация */}
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-700">Курс:</span>
                  <span className="text-gray-600">{assignment.courseName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-700">Тип:</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                    {assignment.type === 'code' ? 'Программирование' : assignment.type}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-700">Макс. баллов:</span>
                  <span className="text-gray-600">{assignment.maxScore}</span>
                </div>
              </div>

              {/* Дедлайн */}
              <div className={`mt-4 p-4 rounded-lg ${
                new Date() > new Date(assignment.dueDate)
                  ? 'bg-red-50 border border-red-200'
                  : 'bg-yellow-50 border border-yellow-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-gray-900">Дедлайн:</div>
                    <div className="text-sm text-gray-600">{formatDate(assignment.dueDate)}</div>
                  </div>
                  <div className={`font-semibold ${
                    new Date() > new Date(assignment.dueDate) ? 'text-red-600' : 'text-yellow-700'
                  }`}>
                    {getTimeRemaining(assignment.dueDate)}
                  </div>
                </div>
              </div>

              {/* Статус сдачи */}
              {hasSubmitted && (
                <div className={`mt-4 p-4 rounded-lg border ${
                  isGraded
                    ? submission.score >= assignment.passingScore
                      ? 'bg-green-50 border-green-200'
                      : 'bg-orange-50 border-orange-200'
                    : 'bg-blue-50 border-blue-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900">
                        {isGraded ? 'Работа проверена' : 'Работа сдана'}
                      </div>
                      <div className="text-sm text-gray-600">
                        {formatDate(submission.submittedAt)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {isGraded ? (
                        submission.score >= assignment.passingScore ? (
                          <span className="text-green-600">✓ Зачтено</span>
                        ) : (
                          <span className="text-orange-600">Не зачтено</span>
                        )
                      ) : (
                        <span className="text-blue-600">На проверке</span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Основной контент */}
              <div className="lg:col-span-2 space-y-6">
                {/* Инструкции */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Описание задания</h2>
                  <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
                    {assignment.instructions}
                  </div>
                </div>

                {/* Материалы */}
                {assignment.attachments && assignment.attachments.length > 0 && (
                  <div className="card">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Прикрепленные файлы</h2>
                    <div className="space-y-2">
                      {assignment.attachments.map((file) => (
                        <a
                          key={file.id}
                          href={file.url}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                              <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                              </svg>
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{file.name}</div>
                              <div className="text-sm text-gray-500">{file.size}</div>
                            </div>
                          </div>
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                          </svg>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Форма сдачи или результат */}
                {!hasSubmitted ? (
                  <div className="card">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Сдать работу</h2>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Загрузите файлы
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors">
                          <input
                            type="file"
                            onChange={handleFileSelect}
                            multiple
                            accept={assignment.settings.allowedFileTypes.join(',')}
                            className="hidden"
                            id="file-upload"
                          />
                          <label htmlFor="file-upload" className="cursor-pointer">
                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <p className="mt-2 text-sm text-gray-600">
                              Нажмите для выбора файлов или перетащите их сюда
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              Разрешенные форматы: {assignment.settings.allowedFileTypes.join(', ')}
                            </p>
                          </label>
                        </div>

                        {selectedFiles.length > 0 && (
                          <div className="mt-4 space-y-2">
                            {selectedFiles.map((file, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <span className="text-sm text-gray-700">{file.name}</span>
                                <button
                                  onClick={() => setSelectedFiles(selectedFiles.filter((_, i) => i !== index))}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  ✕
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Комментарий (необязательно)
                        </label>
                        <textarea
                          value={submitText}
                          onChange={(e) => setSubmitText(e.target.value)}
                          rows={4}
                          placeholder="Добавьте комментарий к вашей работе..."
                          className="input w-full"
                        />
                      </div>

                      <button
                        onClick={handleSubmit}
                        disabled={selectedFiles.length === 0}
                        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Сдать работу
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="card">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Ваша работа</h2>

                    <div className="space-y-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm text-gray-600 mb-2">Загруженные файлы:</div>
                        {submission.files.map((file) => (
                          <div key={file.id} className="flex items-center gap-2 mb-2">
                            <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span className="text-sm font-medium">{file.name}</span>
                            <span className="text-xs text-gray-500">({file.size})</span>
                          </div>
                        ))}
                      </div>

                      {isGraded && submission.feedback && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <div className="font-semibold text-blue-900 mb-2">Отзыв преподавателя:</div>
                          <p className="text-blue-800">{submission.feedback}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Боковая панель */}
              <div className="lg:col-span-1">
                <div className="space-y-6">
                  {/* Критерии оценивания */}
                  <div className="card">
                    <h3 className="font-bold text-gray-900 mb-4">Критерии оценивания</h3>
                    <div className="space-y-3">
                      {assignment.rubric.map((item) => (
                        <div key={item.id} className="border-b border-gray-200 pb-3 last:border-0">
                          <div className="flex justify-between items-start mb-1">
                            <div className="font-medium text-sm text-gray-900">{item.criterion}</div>
                            <div className="text-sm font-semibold text-primary-600">{item.maxPoints} б.</div>
                          </div>
                          <p className="text-xs text-gray-600">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Настройки */}
                  <div className="card">
                    <h3 className="font-bold text-gray-900 mb-4">Информация</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Проходной балл:</span>
                        <span className="font-semibold">{assignment.passingScore}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Попыток:</span>
                        <span className="font-semibold">
                          {submission ? submission.attempts : 0} / {assignment.settings.maxAttempts}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Поздняя сдача:</span>
                        <span className={assignment.settings.allowLateSubmission ? 'text-green-600' : 'text-red-600'}>
                          {assignment.settings.allowLateSubmission ? 'Разрешена' : 'Запрещена'}
                        </span>
                      </div>
                      {assignment.settings.allowLateSubmission && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Штраф:</span>
                          <span className="font-semibold">{assignment.settings.latePenalty}% в день</span>
                        </div>
                      )}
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
