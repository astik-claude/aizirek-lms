import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { notifications as mockNotifications, getUpcomingDeadlines, getDaysUntilDeadline } from '../data/calendarMockData';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Инициализация уведомлений
  useEffect(() => {
    // Загружаем mock уведомления
    setNotifications(mockNotifications);

    // Проверяем дедлайны и создаем уведомления
    checkDeadlineNotifications();
  }, []);

  // Подсчет непрочитанных
  useEffect(() => {
    const count = notifications.filter(n => !n.read).length;
    setUnreadCount(count);
  }, [notifications]);

  // Проверка дедлайнов для создания уведомлений
  const checkDeadlineNotifications = useCallback(() => {
    const upcomingDeadlines = getUpcomingDeadlines(3); // Дедлайны в ближайшие 3 дня

    upcomingDeadlines.forEach(deadline => {
      const daysLeft = getDaysUntilDeadline(deadline.date);

      // Проверяем, нет ли уже такого уведомления
      const existingNotification = notifications.find(
        n => n.type === 'deadline_warning' && n.message.includes(deadline.title)
      );

      if (!existingNotification && daysLeft <= 3 && daysLeft >= 0) {
        const newNotification = {
          id: Date.now() + Math.random(),
          type: 'deadline_warning',
          title: daysLeft === 0 ? 'Дедлайн сегодня!' : `Дедлайн через ${daysLeft} ${getDaysWord(daysLeft)}`,
          message: `Не забудьте сдать "${deadline.title}"`,
          courseId: deadline.courseId,
          courseName: deadline.courseName,
          createdAt: new Date().toISOString(),
          read: false,
          priority: daysLeft <= 1 ? 'high' : 'medium',
          link: `/assignments/${deadline.id}`
        };

        setNotifications(prev => [newNotification, ...prev]);
      }
    });
  }, [notifications]);

  // Склонение слова "день"
  const getDaysWord = (days) => {
    if (days === 1) return 'день';
    if (days >= 2 && days <= 4) return 'дня';
    return 'дней';
  };

  // Отметить уведомление как прочитанное
  const markAsRead = useCallback((notificationId) => {
    setNotifications(prev =>
      prev.map(n =>
        n.id === notificationId ? { ...n, read: true } : n
      )
    );
  }, []);

  // Отметить все как прочитанные
  const markAllAsRead = useCallback(() => {
    setNotifications(prev =>
      prev.map(n => ({ ...n, read: true }))
    );
  }, []);

  // Удалить уведомление
  const removeNotification = useCallback((notificationId) => {
    setNotifications(prev =>
      prev.filter(n => n.id !== notificationId)
    );
  }, []);

  // Очистить все прочитанные
  const clearRead = useCallback(() => {
    setNotifications(prev =>
      prev.filter(n => !n.read)
    );
  }, []);

  // Добавить новое уведомление
  const addNotification = useCallback((notification) => {
    const newNotification = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      read: false,
      ...notification
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  // Получить уведомления по типу
  const getNotificationsByType = useCallback((type) => {
    return notifications.filter(n => n.type === type);
  }, [notifications]);

  // Форматирование времени
  const formatNotificationTime = useCallback((dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return 'Только что';
    if (diffMins < 60) return `${diffMins} мин. назад`;
    if (diffHours < 24) return `${diffHours} ч. назад`;
    if (diffDays === 1) return 'Вчера';
    if (diffDays < 7) return `${diffDays} ${getDaysWord(diffDays)} назад`;

    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short'
    });
  }, []);

  const value = {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearRead,
    addNotification,
    getNotificationsByType,
    formatNotificationTime,
    checkDeadlineNotifications
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}

export default NotificationContext;
