import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { submissions, assignmentDetail } from '../data/assignmentsMockData';

export default function GradingPage() {
  const { assignmentId } = useParams();
  const navigate = useNavigate();
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [gradeData, setGradeData] = useState({ score: '', feedback: '' });
  const [filter, setFilter] = useState('all'); // all, pending, graded

  const assignment = assignmentDetail;
  const filteredSubmissions = submissions.filter(s => {
    if (filter === 'pending') return s.status === 'pending';
    if (filter === 'graded') return s.status === 'graded';
    return true;
  });

  const handleGradeSubmit = () => {
    console.log('Выставление оценки:', { submissionId: selectedSubmission.id, ...gradeData });
    alert(`Оценка ${gradeData.score} выставлена! (mock)`);
    setSelectedSubmission(null);
    setGradeData({ score: '', feedback: '' });
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString('ru-RU', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-6">
              <button onClick={() => navigate('/teacher')} className="text-primary-600 hover:text-primary-700 mb-2">
                ← Назад к курсам
              </button>
              <h1 className="text-3xl font-bold text-gray-900">{assignment.title}</h1>
              <p className="text-gray-600 mt-2">{assignment.courseName}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Всего студентов</div>
                <div className="text-2xl font-bold text-gray-900">{assignment.stats.totalStudents}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Сдано</div>
                <div className="text-2xl font-bold text-blue-600">{assignment.stats.submissionsCount}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">На проверке</div>
                <div className="text-2xl font-bold text-orange-600">{assignment.stats.pendingCount}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Средний балл</div>
                <div className="text-2xl font-bold text-green-600">{assignment.stats.avgScore}</div>
              </div>
            </div>

            {/* Filters */}
            <div className="card mb-6">
              <div className="flex gap-4">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    filter === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Все ({submissions.length})
                </button>
                <button
                  onClick={() => setFilter('pending')}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    filter === 'pending' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  На проверке ({submissions.filter(s => s.status === 'pending').length})
                </button>
                <button
                  onClick={() => setFilter('graded')}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    filter === 'graded' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Проверены ({submissions.filter(s => s.status === 'graded').length})
                </button>
              </div>
            </div>

            {/* Submissions List */}
            <div className="space-y-4">
              {filteredSubmissions.map((submission) => (
                <div key={submission.id} className="card hover:border-primary-300 transition-colors">
                  <div className="flex items-start gap-4">
                    <img
                      src={submission.student.avatar}
                      alt={submission.student.name}
                      className="w-12 h-12 rounded-full"
                    />

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{submission.student.name}</h3>
                          <p className="text-sm text-gray-600">{submission.student.email}</p>
                        </div>
                        <div className="text-right">
                          {submission.status === 'graded' ? (
                            <div className="text-2xl font-bold text-green-600">{submission.score}</div>
                          ) : (
                            <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold">
                              На проверке
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                        <span>📅 Сдано: {formatDate(submission.submittedAt)}</span>
                        <span>📁 Файлов: {submission.files.length}</span>
                        <span>🔄 Попытка: {submission.attemptNumber}</span>
                        {submission.isLate && (
                          <span className="text-red-600 font-semibold">⏰ Просрочено</span>
                        )}
                      </div>

                      <div className="flex gap-2 mb-3">
                        {submission.files.map((file) => (
                          <div key={file.id} className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-lg text-sm">
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                            <span>{file.name}</span>
                          </div>
                        ))}
                      </div>

                      {submission.feedback && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                          <div className="text-sm font-semibold text-blue-900 mb-1">Ваш отзыв:</div>
                          <p className="text-sm text-blue-800">{submission.feedback}</p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        {submission.status === 'pending' ? (
                          <button
                            onClick={() => {
                              setSelectedSubmission(submission);
                              setGradeData({ score: '', feedback: '' });
                            }}
                            className="btn-primary text-sm"
                          >
                            Оценить работу
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setSelectedSubmission(submission);
                              setGradeData({ score: submission.score, feedback: submission.feedback });
                            }}
                            className="btn-secondary text-sm"
                          >
                            Изменить оценку
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filteredSubmissions.length === 0 && (
                <div className="card text-center py-12">
                  <div className="text-gray-400 text-5xl mb-4">📝</div>
                  <p className="text-gray-600">Нет работ для проверки</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Grading Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Оценка работы</h2>
                  <p className="text-gray-600 mt-1">{selectedSubmission.student.name}</p>
                </div>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Оценка (из {assignment.maxScore})
                  </label>
                  <input
                    type="number"
                    value={gradeData.score}
                    onChange={(e) => setGradeData({ ...gradeData, score: e.target.value })}
                    min="0"
                    max={assignment.maxScore}
                    className="input w-full text-2xl font-bold text-center"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Отзыв студенту</label>
                  <textarea
                    value={gradeData.feedback}
                    onChange={(e) => setGradeData({ ...gradeData, feedback: e.target.value })}
                    rows={6}
                    placeholder="Напишите отзыв о работе студента..."
                    className="input w-full"
                  />
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm font-semibold text-gray-900 mb-2">Сданные файлы:</div>
                  {selectedSubmission.files.map((file) => (
                    <div key={file.id} className="flex items-center gap-2 mb-2">
                      <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <span className="text-sm">{file.name}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedSubmission(null)}
                    className="btn-secondary flex-1"
                  >
                    Отмена
                  </button>
                  <button
                    onClick={handleGradeSubmit}
                    disabled={!gradeData.score}
                    className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Сохранить оценку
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
