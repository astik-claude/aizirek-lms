import { Link } from 'react-router-dom';

export default function AssignmentCard({ assignment }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'submitted':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'graded':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'overdue':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Ожидает выполнения';
      case 'submitted':
        return 'Сдано на проверку';
      case 'graded':
        return 'Проверено';
      case 'overdue':
        return 'Просрочено';
      default:
        return status;
    }
  };

  const getDaysLeft = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

    if (diff < 0) return 'Просрочено';
    if (diff === 0) return 'Сегодня';
    if (diff === 1) return 'Завтра';
    return `Через ${diff} дней`;
  };

  return (
    <div className="card group hover:border-2 hover:border-purple-200 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
            {assignment.title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">{assignment.description}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(assignment.status)}`}>
          {getStatusText(assignment.status)}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{new Date(assignment.dueDate).toLocaleDateString('ru-RU')}</span>
          </div>
          <span className={`font-semibold ${
            assignment.status === 'overdue' ? 'text-red-600' :
            getDaysLeft(assignment.dueDate) === 'Сегодня' ? 'text-orange-600' :
            'text-purple-600'
          }`}>
            {getDaysLeft(assignment.dueDate)}
          </span>
        </div>

        {assignment.status === 'graded' && assignment.score !== undefined && (
          <>
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-lavender-50 rounded-xl">
              <span className="text-sm font-medium text-gray-700">Ваша оценка:</span>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-purple-600">{assignment.score}</span>
                <span className="text-sm text-gray-500">/ {assignment.maxScore}</span>
              </div>
            </div>
            <Link to={`/assignments/${assignment.id}`} className="w-full btn-secondary block text-center">
              Посмотреть отзыв
            </Link>
          </>
        )}

        {assignment.status === 'pending' && (
          <Link to={`/assignments/${assignment.id}`} className="w-full btn-primary block text-center">
            Начать выполнение
          </Link>
        )}

        {assignment.status === 'submitted' && (
          <Link to={`/assignments/${assignment.id}`}>
            <div className="flex items-center space-x-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-xl hover:bg-blue-100 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">Ожидает проверки преподавателем</span>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
