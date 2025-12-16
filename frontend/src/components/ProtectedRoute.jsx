import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Показать загрузку пока проверяем аутентификацию
  if (loading) {
    return (
      <div className="min-h-screen bg-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-200 border-t-purple-600 mb-4"></div>
          <p className="text-gray-600">Загрузка...</p>
        </div>
      </div>
    );
  }

  // Если не авторизован, перенаправить на login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Если указаны разрешенные роли, проверить доступ
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Перенаправить на соответствующий дашборд
    switch (user.role) {
      case 'student':
        return <Navigate to="/dashboard" replace />;
      case 'teacher':
        return <Navigate to="/teacher" replace />;
      case 'admin':
        return <Navigate to="/admin" replace />;
      case 'org_admin':
        return <Navigate to="/org-admin/dashboard" replace />;
      default:
        return <Navigate to="/login" replace />;
    }
  }

  // Если все проверки пройдены, показать контент
  return children;
}
