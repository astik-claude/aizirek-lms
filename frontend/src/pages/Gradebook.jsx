import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { gradebook } from '../data/assignmentsMockData';

export default function Gradebook() {
  const navigate = useNavigate();
  const [selectedCourse, setSelectedCourse] = useState(gradebook.courseId);

  const getScoreColor = (score, maxScore) => {
    if (!score) return 'text-gray-400';
    const percentage = (score / maxScore) * 100;
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 70) return 'text-blue-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Журнал оценок</h1>
              <p className="text-gray-600">{gradebook.courseName} • {gradebook.instructor}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Средний балл</div>
                <div className="text-2xl font-bold text-primary-600">{gradebook.stats.avgCourseGrade}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Студентов</div>
                <div className="text-2xl font-bold text-gray-900">{gradebook.students.length}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Заданий</div>
                <div className="text-2xl font-bold text-gray-900">{gradebook.assignments.length}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Выполнение</div>
                <div className="text-2xl font-bold text-green-600">{gradebook.stats.completionRate}%</div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-6">
              <button className="btn-secondary">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Экспорт в Excel
              </button>
              <button className="btn-secondary">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Фильтры
              </button>
            </div>

            {/* Table */}
            <div className="card overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-gray-900 sticky left-0 bg-white z-10">
                      Студент
                    </th>
                    {gradebook.assignments.map((assignment) => (
                      <th key={assignment.id} className="text-center py-4 px-3 min-w-[120px]">
                        <div className="font-semibold text-gray-900 mb-1">{assignment.title}</div>
                        <div className="text-xs text-gray-500 font-normal">из {assignment.maxScore}</div>
                      </th>
                    ))}
                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Средний балл</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Выполнение</th>
                  </tr>
                </thead>
                <tbody>
                  {gradebook.students.map((student) => (
                    <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 sticky left-0 bg-white">
                        <div className="flex items-center gap-3">
                          <img
                            src={student.avatar}
                            alt={student.name}
                            className="w-10 h-10 rounded-full"
                          />
                          <div>
                            <div className="font-medium text-gray-900">{student.name}</div>
                            <div className="text-sm text-gray-500">{student.email}</div>
                          </div>
                        </div>
                      </td>

                      {student.grades.map((grade, index) => {
                        const assignment = gradebook.assignments[index];
                        return (
                          <td key={assignment.id} className="py-4 px-3 text-center">
                            {grade.score !== null ? (
                              <div>
                                <div className={`text-lg font-bold ${getScoreColor(grade.score, assignment.maxScore)}`}>
                                  {grade.score}
                                </div>
                                {grade.isLate && (
                                  <div className="text-xs text-red-600">Поздно</div>
                                )}
                              </div>
                            ) : (
                              <div className="text-gray-400">—</div>
                            )}
                          </td>
                        );
                      })}

                      <td className="py-4 px-4 text-center">
                        <div className="text-lg font-bold text-primary-600">
                          {student.average.toFixed(1)}
                        </div>
                      </td>

                      <td className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: `${student.completionRate}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-700">
                            {student.completionRate}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Legend */}
            <div className="card mt-6">
              <h3 className="font-semibold text-gray-900 mb-3">Аналитика</h3>
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-600 rounded"></div>
                  <span className="text-gray-700">90-100% • Отлично</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-600 rounded"></div>
                  <span className="text-gray-700">70-89% • Хорошо</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-600 rounded"></div>
                  <span className="text-gray-700">60-69% • Удовлетворительно</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-600 rounded"></div>
                  <span className="text-gray-700">&lt;60% • Неудовлетворительно</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gray-400 rounded"></div>
                  <span className="text-gray-700">Не сдано</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
