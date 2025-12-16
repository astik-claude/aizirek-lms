import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import OrgAdminSidebar from '../../components/OrgAdminSidebar';
import { getOrganizationById } from '../../data/organizationMockData';

export default function OrgAdminSettings() {
  const { user } = useAuth();
  const organization = user?.organizationId ? getOrganizationById(user.organizationId) : null;

  const [formData, setFormData] = useState({
    name: organization?.name || '',
    shortName: organization?.shortName || '',
    description: organization?.description || '',
    website: organization?.website || '',
    contactEmail: organization?.contactEmail || '',
    contactPhone: organization?.contactPhone || '',
    address: organization?.address || '',
    allowPublicCourses: organization?.settings.allowPublicCourses || true,
    requireApproval: organization?.settings.requireApproval || true,
    enableCertificates: organization?.settings.enableCertificates || true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Сохранить изменения в localStorage
    alert('Настройки успешно сохранены! (Функция сохранения будет реализована)');
  };

  if (!organization) {
    return (
      <div className="flex min-h-screen bg-purple-50">
        <OrgAdminSidebar />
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
      <OrgAdminSidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Настройки организации
          </h1>
          <p className="text-gray-600">
            Управление настройками {organization.shortName}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
          {/* Основная информация */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Основная информация</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Полное название
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Короткое название
                </label>
                <input
                  type="text"
                  name="shortName"
                  value={formData.shortName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Описание
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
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
                  Адрес
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Контактная информация */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Контактная информация</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Телефон
                </label>
                <input
                  type="tel"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Статистика (только просмотр) */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Статистика</h2>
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
                <div className="flex items-center space-x-1">
                  <p className="text-2xl font-bold text-orange-600">{organization.rating}</p>
                  <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Настройки курсов */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Настройки курсов</h2>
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
            <button type="button" className="btn-secondary">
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
