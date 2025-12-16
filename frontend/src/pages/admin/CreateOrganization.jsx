import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { organizations } from '../../data/organizationMockData';
import { registerUser } from '../../utils/mockAuth';

export default function CreateOrganization() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    description: '',
    website: '',
    contactEmail: '',
    contactPhone: '',
    address: '',
    adminEmail: '',
    adminName: '',
    adminPassword: 'orgadmin123', // Дефолтный пароль
    allowPublicCourses: true,
    requireApproval: true,
    enableCertificates: true,
  });

  const [errors, setErrors] = useState({});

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
    if (!formData.adminEmail.trim()) newErrors.adminEmail = 'Email администратора обязателен';
    if (!formData.adminName.trim()) newErrors.adminName = 'Имя администратора обязательно';

    // Валидация email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.contactEmail && !emailRegex.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Некорректный email';
    }
    if (formData.adminEmail && !emailRegex.test(formData.adminEmail)) {
      newErrors.adminEmail = 'Некорректный email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    // Создаём новую организацию
    const newOrgId = Math.max(...organizations.map(o => o.id)) + 1;

    const newOrganization = {
      id: newOrgId,
      name: formData.name,
      shortName: formData.shortName,
      description: formData.description,
      logo: `https://api.dicebear.com/7.x/shapes/svg?seed=${formData.shortName}`,
      website: formData.website,
      contactEmail: formData.contactEmail,
      contactPhone: formData.contactPhone,
      address: formData.address,
      rating: 0,
      stats: {
        students: 0,
        teachers: 0,
        courses: 0,
        completionRate: 0,
      },
      settings: {
        allowPublicCourses: formData.allowPublicCourses,
        requireApproval: formData.requireApproval,
        enableCertificates: formData.enableCertificates,
      },
      createdAt: new Date().toISOString(),
      status: 'active',
    };

    // Добавляем организацию в массив
    organizations.push(newOrganization);

    // Создаём админа организации
    const adminResult = registerUser({
      email: formData.adminEmail,
      password: formData.adminPassword,
      name: formData.adminName,
      role: 'org_admin',
      organizationId: newOrgId,
    });

    if (!adminResult.success) {
      alert('Ошибка создания админа: ' + adminResult.error);
      return;
    }

    alert(`Организация "${formData.name}" успешно создана!\n\nДанные для входа админа:\nEmail: ${formData.adminEmail}\nПароль: ${formData.adminPassword}`);
    navigate('/admin/organizations');
  };

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Добавить новую организацию 🏢
          </h1>
          <p className="text-gray-600">
            Заполните информацию о новой учебной организации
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
                  placeholder="Кыргызский государственный университет"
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
                  placeholder="КГУ"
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
                  placeholder="Краткое описание организации..."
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
                  placeholder="https://example.kg"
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
                  placeholder="г. Бишкек, ул. Примерная 123"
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
                  placeholder="info@example.kg"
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
                  placeholder="+996 312 12 34 56"
                />
                {errors.contactPhone && <p className="text-red-500 text-xs mt-1">{errors.contactPhone}</p>}
              </div>
            </div>
          </div>

          {/* Администратор организации */}
          <div className="card mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Администратор организации</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Имя администратора *
                </label>
                <input
                  type="text"
                  name="adminName"
                  value={formData.adminName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.adminName ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="Азамат Токтомушев"
                />
                {errors.adminName && <p className="text-red-500 text-xs mt-1">{errors.adminName}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email администратора *
                </label>
                <input
                  type="email"
                  name="adminEmail"
                  value={formData.adminEmail}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.adminEmail ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent`}
                  placeholder="admin@example.kg"
                />
                {errors.adminEmail && <p className="text-red-500 text-xs mt-1">{errors.adminEmail}</p>}
              </div>

              <div className="md:col-span-2">
                <div className="p-4 bg-blue-50 rounded-xl">
                  <p className="text-sm text-blue-800">
                    <strong>Примечание:</strong> Пароль по умолчанию: <code className="bg-blue-100 px-2 py-1 rounded">orgadmin123</code>
                    <br />
                    Администратор сможет изменить пароль после первого входа.
                  </p>
                </div>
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
              Создать организацию
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
