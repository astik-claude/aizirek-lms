import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

export default function OrganizationCard({ organization, showActions = false, onEdit, onDelete }) {
  const orgId = organization._id || organization.id;
  const stats = organization.stats || {};
  const logo = organization.logo || `https://ui-avatars.com/api/?name=${encodeURIComponent(organization.shortName)}&background=7c3aed&color=fff&size=200`;

  return (
    <div className="card hover:border-2 hover:border-purple-200 transition-all">
      <div className="flex items-start space-x-4">
        {/* Organization Logo */}
        <div className="flex-shrink-0">
          <img
            src={logo}
            alt={organization.shortName}
            className="w-20 h-20 rounded-xl object-cover ring-2 ring-purple-100"
          />
        </div>

        {/* Organization Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                {organization.name}
              </h3>
              <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                {organization.shortName}
              </span>
            </div>

            {organization.status === 'active' && (
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                Активна
              </span>
            )}
          </div>

          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {organization.description || 'Описание отсутствует'}
          </p>

          {/* Statistics Grid */}
          <div className="grid grid-cols-4 gap-3 mb-4">
            <div className="text-center p-2 bg-blue-50 rounded-lg">
              <p className="text-xl font-bold text-blue-600">{stats.students || 0}</p>
              <p className="text-xs text-gray-600">Студентов</p>
            </div>
            <div className="text-center p-2 bg-purple-50 rounded-lg">
              <p className="text-xl font-bold text-purple-600">{stats.teachers || 0}</p>
              <p className="text-xs text-gray-600">Преподавателей</p>
            </div>
            <div className="text-center p-2 bg-green-50 rounded-lg">
              <p className="text-xl font-bold text-green-600">{stats.courses || 0}</p>
              <p className="text-xs text-gray-600">Курсов</p>
            </div>
            <div className="text-center p-2 bg-orange-50 rounded-lg">
              <p className="text-xl font-bold text-orange-600">{stats.completionRate || 0}%</p>
              <p className="text-xs text-gray-600">Завершение</p>
            </div>
          </div>

          {/* Contact Info & Rating */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4 text-gray-600">
              {organization.contactEmail && (
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-xs">{organization.contactEmail}</span>
                </div>
              )}
              {organization.contactPhone && (
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-xs">{organization.contactPhone}</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-1">
              <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
              <span className="font-semibold text-gray-900">{organization.rating || 0}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-4 flex items-center justify-end gap-2">
            {showActions ? (
              <>
                <Link
                  to={`/admin/organizations/${orgId}`}
                  className="btn-secondary text-sm"
                >
                  Просмотр
                </Link>
                {onEdit && (
                  <button
                    onClick={() => onEdit(organization)}
                    className="btn-secondary text-sm"
                  >
                    Редактировать
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => onDelete(organization)}
                    className="text-sm px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-medium"
                  >
                    Удалить
                  </button>
                )}
              </>
            ) : (
              <Link
                to={`/organizations/${orgId}`}
                className="btn-primary text-sm"
              >
                Подробнее
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

OrganizationCard.propTypes = {
  organization: PropTypes.shape({
    _id: PropTypes.string,
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    name: PropTypes.string.isRequired,
    shortName: PropTypes.string.isRequired,
    logo: PropTypes.string,
    description: PropTypes.string,
    contactEmail: PropTypes.string,
    contactPhone: PropTypes.string,
    stats: PropTypes.shape({
      students: PropTypes.number,
      teachers: PropTypes.number,
      courses: PropTypes.number,
      completionRate: PropTypes.number,
    }),
    rating: PropTypes.number,
    status: PropTypes.string,
  }).isRequired,
  showActions: PropTypes.bool,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
};
