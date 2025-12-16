import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      // Перенаправление в зависимости от роли
      switch (result.user.role) {
        case 'student':
          navigate('/dashboard');
          break;
        case 'teacher':
          navigate('/teacher');
          break;
        case 'admin':
          navigate('/admin');
          break;
        case 'org_admin':
          navigate('/org-admin');
          break;
        default:
          navigate('/dashboard');
      }
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  const handleDemoLogin = (email, password) => {
    setFormData({ email, password });
    setTimeout(() => {
      document.getElementById('login-form').requestSubmit();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-lavender-50 to-purple-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-lavender-600 bg-clip-text text-transparent mb-2">
            Aizirek LMS
          </h1>
          <p className="text-gray-600">Войдите в свой аккаунт</p>
        </div>

        {/* Форма входа */}
        <div className="bg-white rounded-2xl shadow-soft p-8">
          <form id="login-form" onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input w-full"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Пароль
              </label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="input w-full"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Вход...' : 'Войти'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/register" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
              Нет аккаунта? Зарегистрироваться
            </Link>
          </div>
        </div>

        {/* Демо-аккаунты */}
        <div className="mt-6 bg-white rounded-2xl shadow-soft p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Демо-аккаунты для тестирования:
          </h3>
          <div className="space-y-2">
            <button
              onClick={() => handleDemoLogin('student@aizirek.com', 'student123')}
              className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
            >
              <div className="font-medium text-blue-900">Студент</div>
              <div className="text-xs text-blue-600">student@aizirek.com / student123</div>
            </button>
            <button
              onClick={() => handleDemoLogin('teacher@aizirek.com', 'teacher123')}
              className="w-full text-left px-4 py-3 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors"
            >
              <div className="font-medium text-purple-900">Преподаватель</div>
              <div className="text-xs text-purple-600">teacher@aizirek.com / teacher123</div>
            </button>
            <button
              onClick={() => handleDemoLogin('admin@aizirek.com', 'admin123')}
              className="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 rounded-xl transition-colors"
            >
              <div className="font-medium text-green-900">Администратор</div>
              <div className="text-xs text-green-600">admin@aizirek.com / admin123</div>
            </button>
            <button
              onClick={() => handleDemoLogin('admin.kgtu@aizirek.com', 'orgadmin123')}
              className="w-full text-left px-4 py-3 bg-orange-50 hover:bg-orange-100 rounded-xl transition-colors"
            >
              <div className="font-medium text-orange-900">Админ организации (КГТУ)</div>
              <div className="text-xs text-orange-600">admin.kgtu@aizirek.com / orgadmin123</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
