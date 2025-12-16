import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

export default function CreateCourse() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Основная информация
    title: '',
    description: '',
    category: '',
    level: 'beginner',
    language: 'russian',
    price: '',
    duration: '',

    // Обложка
    coverImage: null,
    coverImagePreview: null,

    // Что изучат
    learningOutcomes: ['', '', ''],

    // Требования
    requirements: [''],

    // Структура курса
    sections: [
      {
        id: 1,
        title: '',
        description: '',
        topics: [{ id: 1, title: '', type: 'video', duration: '' }],
      },
    ],

    // Настройки
    enrollmentType: 'open', // open, key, approval
    enrollmentKey: '',
    startDate: '',
    endDate: '',
    maxStudents: '',
  });

  const categories = [
    'Программирование',
    'Веб-разработка',
    'Дизайн',
    'Data Science',
    'Маркетинг',
    'Бизнес',
    'Языки',
    'Другое',
  ];

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          coverImage: file,
          coverImagePreview: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const addLearningOutcome = () => {
    setFormData({
      ...formData,
      learningOutcomes: [...formData.learningOutcomes, ''],
    });
  };

  const updateLearningOutcome = (index, value) => {
    const updated = [...formData.learningOutcomes];
    updated[index] = value;
    setFormData({ ...formData, learningOutcomes: updated });
  };

  const removeLearningOutcome = (index) => {
    const updated = formData.learningOutcomes.filter((_, i) => i !== index);
    setFormData({ ...formData, learningOutcomes: updated });
  };

  const addRequirement = () => {
    setFormData({
      ...formData,
      requirements: [...formData.requirements, ''],
    });
  };

  const updateRequirement = (index, value) => {
    const updated = [...formData.requirements];
    updated[index] = value;
    setFormData({ ...formData, requirements: updated });
  };

  const removeRequirement = (index) => {
    const updated = formData.requirements.filter((_, i) => i !== index);
    setFormData({ ...formData, requirements: updated });
  };

  const addSection = () => {
    setFormData({
      ...formData,
      sections: [
        ...formData.sections,
        {
          id: Date.now(),
          title: '',
          description: '',
          topics: [{ id: Date.now(), title: '', type: 'video', duration: '' }],
        },
      ],
    });
  };

  const updateSection = (sectionId, field, value) => {
    const updated = formData.sections.map((section) =>
      section.id === sectionId ? { ...section, [field]: value } : section
    );
    setFormData({ ...formData, sections: updated });
  };

  const removeSection = (sectionId) => {
    const updated = formData.sections.filter((section) => section.id !== sectionId);
    setFormData({ ...formData, sections: updated });
  };

  const addTopic = (sectionId) => {
    const updated = formData.sections.map((section) =>
      section.id === sectionId
        ? {
            ...section,
            topics: [...section.topics, { id: Date.now(), title: '', type: 'video', duration: '' }],
          }
        : section
    );
    setFormData({ ...formData, sections: updated });
  };

  const updateTopic = (sectionId, topicId, field, value) => {
    const updated = formData.sections.map((section) =>
      section.id === sectionId
        ? {
            ...section,
            topics: section.topics.map((topic) =>
              topic.id === topicId ? { ...topic, [field]: value } : topic
            ),
          }
        : section
    );
    setFormData({ ...formData, sections: updated });
  };

  const removeTopic = (sectionId, topicId) => {
    const updated = formData.sections.map((section) =>
      section.id === sectionId
        ? {
            ...section,
            topics: section.topics.filter((topic) => topic.id !== topicId),
          }
        : section
    );
    setFormData({ ...formData, sections: updated });
  };

  const handleSubmit = () => {
    console.log('Создание курса:', formData);
    alert('Курс успешно создан! (mock)');
    navigate('/teacher');
  };

  const steps = [
    { id: 1, title: 'Основная информация', description: 'Название, описание, категория' },
    { id: 2, title: 'Детали курса', description: 'Что изучат студенты' },
    { id: 3, title: 'Программа курса', description: 'Разделы и темы' },
    { id: 4, title: 'Настройки', description: 'Доступ и ограничения' },
  ];

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Название курса *</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => handleInputChange('title', e.target.value)}
          placeholder="Например: Python для начинающих"
          className="input w-full"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Описание курса *</label>
        <textarea
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Краткое описание курса, что изучат студенты..."
          rows={5}
          className="input w-full"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Категория *</label>
          <select
            value={formData.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
            className="input w-full"
            required
          >
            <option value="">Выберите категорию</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Уровень сложности *</label>
          <select
            value={formData.level}
            onChange={(e) => handleInputChange('level', e.target.value)}
            className="input w-full"
          >
            <option value="beginner">Начинающий</option>
            <option value="intermediate">Средний</option>
            <option value="advanced">Продвинутый</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Длительность</label>
          <input
            type="text"
            value={formData.duration}
            onChange={(e) => handleInputChange('duration', e.target.value)}
            placeholder="Например: 8 недель"
            className="input w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Цена (с)</label>
          <input
            type="number"
            value={formData.price}
            onChange={(e) => handleInputChange('price', e.target.value)}
            placeholder="15000"
            className="input w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Язык курса *</label>
          <select
            value={formData.language}
            onChange={(e) => handleInputChange('language', e.target.value)}
            className="input w-full"
          >
            <option value="russian">Русский</option>
            <option value="english">Английский</option>
            <option value="kazakh">Казахский</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Обложка курса</label>
        <div className="mt-2">
          {formData.coverImagePreview ? (
            <div className="relative inline-block">
              <img
                src={formData.coverImagePreview}
                alt="Preview"
                className="w-full h-48 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={() => setFormData({ ...formData, coverImage: null, coverImagePreview: null })}
                className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600"
              >
                Удалить
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-10 h-10 mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="mb-2 text-sm text-gray-500">
                  <span className="font-semibold">Нажмите для загрузки</span> или перетащите
                </p>
                <p className="text-xs text-gray-500">PNG, JPG до 10MB</p>
              </div>
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
            </label>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Что изучат студенты</label>
        <p className="text-sm text-gray-500 mb-4">Перечислите основные знания и навыки, которые получат студенты</p>
        <div className="space-y-3">
          {formData.learningOutcomes.map((outcome, index) => (
            <div key={index} className="flex gap-2">
              <span className="text-primary-500 mt-3">✓</span>
              <input
                type="text"
                value={outcome}
                onChange={(e) => updateLearningOutcome(index, e.target.value)}
                placeholder="Например: Основы синтаксиса Python"
                className="input flex-1"
              />
              {formData.learningOutcomes.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLearningOutcome(index)}
                  className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addLearningOutcome}
          className="mt-3 btn-secondary"
        >
          + Добавить результат
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Требования</label>
        <p className="text-sm text-gray-500 mb-4">Что нужно знать студенту перед началом курса</p>
        <div className="space-y-3">
          {formData.requirements.map((requirement, index) => (
            <div key={index} className="flex gap-2">
              <span className="text-gray-400 mt-3">•</span>
              <input
                type="text"
                value={requirement}
                onChange={(e) => updateRequirement(index, e.target.value)}
                placeholder="Например: Базовые знания компьютера"
                className="input flex-1"
              />
              {formData.requirements.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeRequirement(index)}
                  className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addRequirement}
          className="mt-3 btn-secondary"
        >
          + Добавить требование
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Структура курса</h3>
        <p className="text-sm text-gray-500 mb-6">
          Организуйте материалы курса по разделам и темам
        </p>

        <div className="space-y-6">
          {formData.sections.map((section, sectionIndex) => (
            <div key={section.id} className="card bg-gray-50">
              <div className="flex justify-between items-start mb-4">
                <h4 className="font-semibold text-gray-900">Раздел {sectionIndex + 1}</h4>
                {formData.sections.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSection(section.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    Удалить раздел
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  value={section.title}
                  onChange={(e) => updateSection(section.id, 'title', e.target.value)}
                  placeholder="Название раздела"
                  className="input w-full"
                />

                <textarea
                  value={section.description}
                  onChange={(e) => updateSection(section.id, 'description', e.target.value)}
                  placeholder="Описание раздела"
                  rows={2}
                  className="input w-full"
                />

                <div className="space-y-3 ml-6">
                  <p className="text-sm font-medium text-gray-700">Темы:</p>
                  {section.topics.map((topic, topicIndex) => (
                    <div key={topic.id} className="flex gap-2 items-start">
                      <span className="text-gray-400 mt-3">{topicIndex + 1}.</span>
                      <div className="flex-1 grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={topic.title}
                          onChange={(e) => updateTopic(section.id, topic.id, 'title', e.target.value)}
                          placeholder="Название темы"
                          className="input col-span-2"
                        />
                        <select
                          value={topic.type}
                          onChange={(e) => updateTopic(section.id, topic.id, 'type', e.target.value)}
                          className="input"
                        >
                          <option value="video">Видео</option>
                          <option value="text">Текст</option>
                          <option value="quiz">Тест</option>
                          <option value="assignment">Задание</option>
                        </select>
                      </div>
                      {section.topics.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeTopic(section.id, topic.id)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addTopic(section.id)}
                    className="btn-secondary text-sm"
                  >
                    + Добавить тему
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addSection}
          className="btn-secondary"
        >
          + Добавить раздел
        </button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Тип записи</label>
        <div className="space-y-3">
          <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-primary-300">
            <input
              type="radio"
              name="enrollmentType"
              value="open"
              checked={formData.enrollmentType === 'open'}
              onChange={(e) => handleInputChange('enrollmentType', e.target.value)}
              className="text-primary-600"
            />
            <div>
              <div className="font-medium text-gray-900">Открытая запись</div>
              <div className="text-sm text-gray-500">Любой студент может записаться</div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-primary-300">
            <input
              type="radio"
              name="enrollmentType"
              value="key"
              checked={formData.enrollmentType === 'key'}
              onChange={(e) => handleInputChange('enrollmentType', e.target.value)}
              className="text-primary-600"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-900">Запись по ключу</div>
              <div className="text-sm text-gray-500">Требуется ключ доступа</div>
              {formData.enrollmentType === 'key' && (
                <input
                  type="text"
                  value={formData.enrollmentKey}
                  onChange={(e) => handleInputChange('enrollmentKey', e.target.value)}
                  placeholder="Введите ключ доступа"
                  className="input w-full mt-2"
                />
              )}
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-primary-300">
            <input
              type="radio"
              name="enrollmentType"
              value="approval"
              checked={formData.enrollmentType === 'approval'}
              onChange={(e) => handleInputChange('enrollmentType', e.target.value)}
              className="text-primary-600"
            />
            <div>
              <div className="font-medium text-gray-900">С одобрением</div>
              <div className="text-sm text-gray-500">Вы одобряете каждую заявку</div>
            </div>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Дата начала</label>
          <input
            type="date"
            value={formData.startDate}
            onChange={(e) => handleInputChange('startDate', e.target.value)}
            className="input w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Дата окончания</label>
          <input
            type="date"
            value={formData.endDate}
            onChange={(e) => handleInputChange('endDate', e.target.value)}
            className="input w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Макс. кол-во студентов</label>
          <input
            type="number"
            value={formData.maxStudents}
            onChange={(e) => handleInputChange('maxStudents', e.target.value)}
            placeholder="Без ограничений"
            className="input w-full"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            {/* Заголовок */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Создание курса</h1>
              <p className="text-gray-600">Заполните информацию о вашем курсе</p>
            </div>

            {/* Индикатор прогресса */}
            <div className="mb-8">
              <div className="flex justify-between items-center">
                {steps.map((step, index) => (
                  <React.Fragment key={step.id}>
                    <div className="flex flex-col items-center flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                          currentStep === step.id
                            ? 'bg-primary-500 text-white'
                            : currentStep > step.id
                            ? 'bg-primary-100 text-primary-600'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {currentStep > step.id ? '✓' : step.id}
                      </div>
                      <div className="mt-2 text-center">
                        <div className="text-sm font-medium text-gray-900">{step.title}</div>
                        <div className="text-xs text-gray-500 mt-1 hidden md:block">{step.description}</div>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`flex-1 h-1 mx-2 ${currentStep > step.id ? 'bg-primary-500' : 'bg-gray-200'}`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Форма */}
            <div className="card mb-8">
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}
              {currentStep === 4 && renderStep4()}
            </div>

            {/* Навигационные кнопки */}
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : navigate('/teacher')}
                className="btn-secondary"
              >
                {currentStep === 1 ? 'Отмена' : 'Назад'}
              </button>

              <button
                type="button"
                onClick={() => currentStep < 4 ? setCurrentStep(currentStep + 1) : handleSubmit()}
                className="btn-primary"
              >
                {currentStep === 4 ? 'Создать курс' : 'Далее'}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
