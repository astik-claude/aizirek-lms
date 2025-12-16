import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function CreateAssignment() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    courseId: '',
    title: '',
    description: '',
    type: 'code',
    maxScore: 100,
    passingScore: 60,
    dueDate: '',
    dueTime: '23:59',
    instructions: '',
    rubric: [{ criterion: '', maxPoints: '', description: '' }],
    allowLateSubmission: true,
    latePenalty: 10,
    maxAttempts: 3,
    allowedFileTypes: '.py,.ipynb,.txt',
  });

  const courses = [
    { id: 1, name: 'Python для начинающих' },
    { id: 2, name: 'JavaScript: от основ к продвинутому' },
    { id: 3, name: 'React разработка' },
  ];

  const assignmentTypes = [
    { value: 'code', label: 'Код / Программирование' },
    { value: 'essay', label: 'Эссе / Текст' },
    { value: 'project', label: 'Проект' },
    { value: 'file', label: 'Загрузка файла' },
  ];

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const addRubricItem = () => {
    setFormData({
      ...formData,
      rubric: [...formData.rubric, { criterion: '', maxPoints: '', description: '' }],
    });
  };

  const updateRubricItem = (index, field, value) => {
    const updated = [...formData.rubric];
    updated[index][field] = value;
    setFormData({ ...formData, rubric: updated });
  };

  const removeRubricItem = (index) => {
    const updated = formData.rubric.filter((_, i) => i !== index);
    setFormData({ ...formData, rubric: updated });
  };

  const handleSubmit = () => {
    console.log('Создание задания:', formData);
    alert('Задание успешно создано! (mock)');
    navigate('/teacher');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Создание задания</h1>
              <p className="text-gray-600">Создайте новое задание для студентов</p>
            </div>

            <div className="space-y-6">
              {/* Основная информация */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Основная информация</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Выберите курс *</label>
                    <select
                      value={formData.courseId}
                      onChange={(e) => handleInputChange('courseId', e.target.value)}
                      className="input w-full"
                      required
                    >
                      <option value="">Выберите курс</option>
                      {courses.map((course) => (
                        <option key={course.id} value={course.id}>{course.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Название задания *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      placeholder="Например: Практика: Калькулятор на Python"
                      className="input w-full"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Краткое описание</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Краткое описание задания..."
                      rows={3}
                      className="input w-full"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Тип задания *</label>
                      <select
                        value={formData.type}
                        onChange={(e) => handleInputChange('type', e.target.value)}
                        className="input w-full"
                      >
                        {assignmentTypes.map((type) => (
                          <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Макс. баллов *</label>
                      <input
                        type="number"
                        value={formData.maxScore}
                        onChange={(e) => handleInputChange('maxScore', e.target.value)}
                        className="input w-full"
                        min="1"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Проходной балл</label>
                      <input
                        type="number"
                        value={formData.passingScore}
                        onChange={(e) => handleInputChange('passingScore', e.target.value)}
                        className="input w-full"
                        min="1"
                        max={formData.maxScore}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Дедлайн *</label>
                      <div className="flex gap-2">
                        <input
                          type="date"
                          value={formData.dueDate}
                          onChange={(e) => handleInputChange('dueDate', e.target.value)}
                          className="input flex-1"
                          required
                        />
                        <input
                          type="time"
                          value={formData.dueTime}
                          onChange={(e) => handleInputChange('dueTime', e.target.value)}
                          className="input w-32"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Инструкции */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Инструкции для студентов</h2>
                <textarea
                  value={formData.instructions}
                  onChange={(e) => handleInputChange('instructions', e.target.value)}
                  placeholder="Подробные инструкции к заданию (поддерживается Markdown)..."
                  rows={10}
                  className="input w-full font-mono text-sm"
                />
                <p className="text-sm text-gray-500 mt-2">
                  Вы можете использовать Markdown для форматирования (заголовки, списки, код и т.д.)
                </p>
              </div>

              {/* Критерии оценивания */}
              <div className="card">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Критерии оценивания</h2>
                  <button type="button" onClick={addRubricItem} className="btn-secondary text-sm">
                    + Добавить критерий
                  </button>
                </div>

                <div className="space-y-4">
                  {formData.rubric.map((item, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-gray-900">Критерий {index + 1}</h3>
                        {formData.rubric.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeRubricItem(index)}
                            className="text-red-600 hover:text-red-700 text-sm"
                          >
                            Удалить
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="md:col-span-2">
                          <input
                            type="text"
                            value={item.criterion}
                            onChange={(e) => updateRubricItem(index, 'criterion', e.target.value)}
                            placeholder="Название критерия"
                            className="input w-full"
                          />
                        </div>
                        <div>
                          <input
                            type="number"
                            value={item.maxPoints}
                            onChange={(e) => updateRubricItem(index, 'maxPoints', e.target.value)}
                            placeholder="Баллов"
                            className="input w-full"
                            min="1"
                          />
                        </div>
                      </div>

                      <textarea
                        value={item.description}
                        onChange={(e) => updateRubricItem(index, 'description', e.target.value)}
                        placeholder="Описание критерия..."
                        rows={2}
                        className="input w-full mt-3"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Настройки */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Настройки</h2>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">Разрешить сдачу после дедлайна</div>
                      <div className="text-sm text-gray-600">Студенты смогут сдать работу с опозданием</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.allowLateSubmission}
                        onChange={(e) => handleInputChange('allowLateSubmission', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  {formData.allowLateSubmission && (
                    <div className="pl-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Штраф за опоздание (% в день)
                      </label>
                      <input
                        type="number"
                        value={formData.latePenalty}
                        onChange={(e) => handleInputChange('latePenalty', e.target.value)}
                        className="input w-full md:w-48"
                        min="0"
                        max="100"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Максимальное количество попыток
                    </label>
                    <input
                      type="number"
                      value={formData.maxAttempts}
                      onChange={(e) => handleInputChange('maxAttempts', e.target.value)}
                      className="input w-full md:w-48"
                      min="1"
                      max="10"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Разрешенные типы файлов
                    </label>
                    <input
                      type="text"
                      value={formData.allowedFileTypes}
                      onChange={(e) => handleInputChange('allowedFileTypes', e.target.value)}
                      placeholder=".py,.ipynb,.txt"
                      className="input w-full"
                    />
                    <p className="text-sm text-gray-500 mt-1">Через запятую, например: .py,.ipynb,.txt</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Кнопки действий */}
            <div className="flex justify-between mt-8">
              <button
                type="button"
                onClick={() => navigate('/teacher')}
                className="btn-secondary"
              >
                Отмена
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                className="btn-primary"
              >
                Создать задание
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
