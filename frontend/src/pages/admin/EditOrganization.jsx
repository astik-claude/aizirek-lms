import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { getOrganizationById } from '../../data/organizationMockData';

export default function EditOrganization() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [organization, setOrganization] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    description: '',
    website: '',
    contactEmail: '',
    contactPhone: '',
    address: '',
    allowPublicCourses: true,
    requireApproval: true,
    enableCertificates: true,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const org = getOrganizationById(parseInt(id));
    if (org) {
      setOrganization(org);
      setFormData({
        name: org.name,
        shortName: org.shortName,
        description: org.description,
        website: org.website,
        contactEmail: org.contactEmail,
        contactPhone: org.contactPhone,
        address: org.address,
        allowPublicCourses: org.settings.allowPublicCourses,
        requireApproval: org.settings.requireApproval,
        enableCertificates: org.settings.enableCertificates,
      });
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Название обязательно';
    if (!formData.shortName.trim()) newErrors.shortName = 'Короткое название обязательно';
    if (!formData.description.trim()) newErrors.description = 'Описание обязательно';
    if (!formData.contactEmail.trim()) newErrors.contactEmail = 'Email обязателен';
    if (!formData.contactPhone.trim()) newErrors.contactPhone = 'Телефон обязателен';
    if (!formData.address.trim()) newErrors.address = 'Адрес обязателен';

    // Валидация email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.contactEmail && !emailRegex.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Некорректный email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    // TODO: Обновить данные в localStorage
    console.log('Updating organization:', formData);
    alert('Организация успешно обновлена! (Функция сохранения будет реализована)');
    navigate('/admin/organizations');
  };

  if (!organization) {
    return (
      <div className="flex min-h-screen bg-purple-50">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="card text-center py-12">
            <p className="text-gray-600">Организация не найдена</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Редактировать организацию 🏢
          </h1>
          <p className="text-gray-600">
            Обновите информацию об организации {organization.shortName}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-4xl">
          {/* Основная информация */}
          <div className="card mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Основная информация</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Полное название *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Короткое название *
                </label>
                <input
                  type="text"
                  name="shortName"
                  value={formData.shortName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.shortName ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                />
                {errors.shortName && <p className="text-red-500 text-xs mt-1">{errors.shortName}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Описание *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full px-4 py-2 border ${errors.description ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Веб-сайт
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Адрес *
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.address ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>
            </div>
          </div>

          {/* Контактная информация */}
          <div className="card mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Контактная информация</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email организации *
                </label>
                <input
                  type="email"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.contactEmail ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                />
                {errors.contactEmail && <p className="text-red-500 text-xs mt-1">{errors.contactEmail}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Телефон *
                </label>
                <input
                  type="tel"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.contactPhone ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                />
                {errors.contactPhone && <p className="text-red-500 text-xs mt-1">{errors.contactPhone}</p>}
              </div>
            </div>
          </div>

          {/* Статистика (только для просмотра) */}
          <div className="card mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Статистика (только просмотр)</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Студентов</p>
                <p className="text-2xl font-bold text-blue-600">{organization.stats.students}</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Преподавателей</p>
                <p className="text-2xl font-bold text-purple-600">{organization.stats.teachers}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Курсов</p>
                <p className="text-2xl font-bold text-green-600">{organization.stats.courses}</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Рейтинг</p>
                <p className="text-2xl font-bold text-orange-600">{organization.rating}</p>
              </div>
            </div>
          </div>

          {/* Настройки */}
          <div className="card mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Настройки</h2>
            <div className="space-y-3">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="allowPublicCourses"
                  checked={formData.allowPublicCourses}
                  onChange={handleChange}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                />
                <div>
                  <p className="font-medium text-gray-900">Публичные курсы</p>
                  <p className="text-sm text-gray-600">Разрешить курсы организации отображаться в общем каталоге</p>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="requireApproval"
                  checked={formData.requireApproval}
                  onChange={handleChange}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                />
                <div>
                  <p className="font-medium text-gray-900">Требовать одобрение</p>
                  <p className="text-sm text-gray-600">Новые курсы требуют одобрения администратора</p>
                </div>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="enableCertificates"
                  checked={formData.enableCertificates}
                  onChange={handleChange}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                />
                <div>
                  <p className="font-medium text-gray-900">Сертификаты</p>
                  <p className="text-sm text-gray-600">Включить выдачу сертификатов по завершению курсов</p>
                </div>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/admin/organizations')}
              className="btn-secondary"
            >
              Отмена
            </button>
            <button type="submit" className="btn-primary">
              Сохранить изменения
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
