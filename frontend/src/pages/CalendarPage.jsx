import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Calendar from '../components/Calendar';
import {
  getUpcomingDeadlines,
  eventTypes,
  getDaysUntilDeadline,
  holidays,
  getTeacherWeekSchedule,
  getTeacherScheduleForDay,
  getTeacherStats
} from '../data/calendarMockData';

// Компонент расписания преподавателя
function TeacherSchedulePage() {
  const [selectedDay, setSelectedDay] = useState(new Date().getDay() || 1); // По умолчанию текущий день или понедельник
  const weekSchedule = getTeacherWeekSchedule();
  const stats = getTeacherStats();
  const todayLessons = getTeacherScheduleForDay(new Date().getDay());

  const dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт'];
  const fullDayNames = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница'];

  const getLessonTypeStyles = (type) => {
    switch (type) {
      case 'lecture':
        return { bg: 'bg-blue-100', border: 'border-blue-400', text: 'text-blue-700', badge: 'bg-blue-500' };
      case 'practice':
        return { bg: 'bg-green-100', border: 'border-green-400', text: 'text-green-700', badge: 'bg-green-500' };
      case 'consultation':
        return { bg: 'bg-purple-100', border: 'border-purple-400', text: 'text-purple-700', badge: 'bg-purple-500' };
      default:
        return { bg: 'bg-gray-100', border: 'border-gray-400', text: 'text-gray-700', badge: 'bg-gray-500' };
    }
  };

  const getLessonTypeName = (type) => {
    switch (type) {
      case 'lecture': return 'Лекция';
      case 'practice': return 'Практика';
      case 'consultation': return 'Консультация';
      default: return type;
    }
  };

  const currentDayOfWeek = new Date().getDay();

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Расписание занятий</h1>
          <p className="text-gray-600">Ваше расписание на неделю</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          <div className="card bg-gradient-to-br from-purple-500 to-lavender-500 text-white">
            <div className="text-2xl font-bold">{stats.totalLessons}</div>
            <div className="text-purple-100 text-sm">Занятий в неделю</div>
          </div>
          <div className="card bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
            <div className="text-2xl font-bold">{stats.lectures}</div>
            <div className="text-blue-100 text-sm">Лекций</div>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
            <div className="text-2xl font-bold">{stats.practices}</div>
            <div className="text-green-100 text-sm">Практик</div>
          </div>
          <div className="card bg-gradient-to-br from-purple-500 to-pink-500 text-white">
            <div className="text-2xl font-bold">{stats.consultations}</div>
            <div className="text-purple-100 text-sm">Консультаций</div>
          </div>
          <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <div className="text-2xl font-bold">{stats.totalHours}</div>
            <div className="text-orange-100 text-sm">Часов в неделю</div>
          </div>
          <div className="card bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
            <div className="text-2xl font-bold">{stats.groupsCount}</div>
            <div className="text-indigo-100 text-sm">Групп</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Schedule */}
          <div className="lg:col-span-2 space-y-6">
            {/* Day Tabs */}
            <div className="card">
              <div className="flex space-x-2 mb-6">
                {[1, 2, 3, 4, 5].map(day => (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                      selectedDay === day
                        ? 'bg-purple-600 text-white shadow-lg'
                        : day === currentDayOfWeek
                          ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <div className="text-sm">{dayNames[day - 1]}</div>
                    {day === currentDayOfWeek && selectedDay !== day && (
                      <div className="text-xs mt-1">Сегодня</div>
                    )}
                  </button>
                ))}
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {fullDayNames[selectedDay - 1]}
                {selectedDay === currentDayOfWeek && (
                  <span className="ml-2 text-sm font-normal text-purple-600">(сегодня)</span>
                )}
              </h2>

              {/* Lessons for selected day */}
              <div className="space-y-4">
                {weekSchedule[selectedDay]?.lessons.length > 0 ? (
                  weekSchedule[selectedDay].lessons.map(lesson => {
                    const styles = getLessonTypeStyles(lesson.type);
                    return (
                      <div
                        key={lesson.id}
                        className={`p-4 rounded-xl border-l-4 ${styles.bg} ${styles.border}`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`px-2 py-0.5 text-xs font-medium text-white rounded ${styles.badge}`}>
                                {getLessonTypeName(lesson.type)}
                              </span>
                              <span className="text-sm text-gray-500">{lesson.group}</span>
                            </div>
                            <h3 className="font-semibold text-gray-900 text-lg">{lesson.title}</h3>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                              <span className="flex items-center">
                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {lesson.location}
                              </span>
                              {lesson.studentsCount && (
                                <span className="flex items-center">
                                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                  </svg>
                                  {lesson.studentsCount} студентов
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-gray-900">{lesson.time}</div>
                            <div className="text-sm text-gray-500">{lesson.endTime}</div>
                            <div className="text-xs text-gray-400 mt-1">{lesson.duration} мин</div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p>В этот день нет занятий</p>
                  </div>
                )}
              </div>
            </div>

            {/* Week Overview */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Обзор недели</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="py-2 px-3 text-left text-gray-600">День</th>
                      <th className="py-2 px-3 text-center text-gray-600">Занятий</th>
                      <th className="py-2 px-3 text-center text-gray-600">Лекции</th>
                      <th className="py-2 px-3 text-center text-gray-600">Практики</th>
                      <th className="py-2 px-3 text-center text-gray-600">Часов</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5].map(day => {
                      const dayLessons = weekSchedule[day]?.lessons || [];
                      const lectures = dayLessons.filter(l => l.type === 'lecture').length;
                      const practices = dayLessons.filter(l => l.type === 'practice').length;
                      const hours = dayLessons.reduce((sum, l) => sum + l.duration, 0) / 60;

                      return (
                        <tr
                          key={day}
                          className={`border-b cursor-pointer hover:bg-purple-50 transition-colors ${
                            day === currentDayOfWeek ? 'bg-purple-50' : ''
                          }`}
                          onClick={() => setSelectedDay(day)}
                        >
                          <td className="py-3 px-3 font-medium">
                            {fullDayNames[day - 1]}
                            {day === currentDayOfWeek && (
                              <span className="ml-2 text-xs text-purple-600">(сегодня)</span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-center">{dayLessons.length}</td>
                          <td className="py-3 px-3 text-center text-blue-600">{lectures}</td>
                          <td className="py-3 px-3 text-center text-green-600">{practices}</td>
                          <td className="py-3 px-3 text-center">{hours.toFixed(1)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Today's Schedule */}
            {currentDayOfWeek >= 1 && currentDayOfWeek <= 5 && (
              <div className="card">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <svg className="w-5 h-5 text-purple-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Сегодня
                </h3>
                {todayLessons.length > 0 ? (
                  <div className="space-y-3">
                    {todayLessons.map(lesson => {
                      const styles = getLessonTypeStyles(lesson.type);
                      return (
                        <div key={lesson.id} className={`p-3 rounded-lg ${styles.bg}`}>
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="font-medium text-gray-900">{lesson.title}</div>
                              <div className="text-sm text-gray-600">{lesson.group}</div>
                              <div className="text-xs text-gray-500 mt-1">{lesson.location}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-gray-900">{lesson.time}</div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">Сегодня выходной</p>
                )}
              </div>
            )}

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Быстрые действия</h3>
              <div className="space-y-3">
                <Link to="/teacher" className="flex items-center space-x-3 p-3 hover:bg-purple-50 rounded-xl transition-colors">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-700">Панель преподавателя</span>
                </Link>
                <Link to="/teacher/courses/create" className="flex items-center space-x-3 p-3 hover:bg-purple-50 rounded-xl transition-colors">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-700">Создать курс</span>
                </Link>
                <Link to="/teacher/assignments/create" className="flex items-center space-x-3 p-3 hover:bg-purple-50 rounded-xl transition-colors">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-700">Создать задание</span>
                </Link>
              </div>
            </div>

            {/* Holidays info */}
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Ближайшие праздники
              </h3>
              <div className="space-y-2">
                {holidays
                  .filter(h => {
                    const holidayDate = new Date(h.date);
                    const today = new Date();
                    return holidayDate >= today;
                  })
                  .slice(0, 3)
                  .map(holiday => (
                    <div
                      key={holiday.id}
                      className="flex items-center justify-between p-2 bg-red-50 rounded-lg"
                    >
                      <span className="text-sm text-gray-700">{holiday.name}</span>
                      <span className="text-xs text-red-600 font-medium">
                        {new Date(holiday.date).toLocaleDateString('ru-RU', {
                          day: 'numeric',
                          month: 'short'
                        })}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Компонент календаря студента (оригинальный)
function StudentCalendarPage() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvents, setSelectedEvents] = useState([]);
  const upcomingDeadlines = getUpcomingDeadlines(14);

  const handleDateSelect = (date, events) => {
    setSelectedDate(date);
    setSelectedEvents(events);
  };

  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('ru-RU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getEventTypeInfo = (type) => {
    return eventTypes[type] || { name: type, bgColor: 'bg-gray-100', textColor: 'text-gray-600' };
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high':
        return <span className="px-2 py-0.5 text-xs font-medium bg-red-100 text-red-600 rounded-full">Срочно</span>;
      case 'medium':
        return <span className="px-2 py-0.5 text-xs font-medium bg-yellow-100 text-yellow-600 rounded-full">Важно</span>;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Календарь</h1>
          <p className="text-gray-600">Отслеживайте занятия, дедлайны и праздники</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <Calendar onDateSelect={handleDateSelect} />

            {/* Selected date events */}
            {selectedDate && (
              <div className="mt-6 bg-white rounded-2xl shadow-soft p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  {formatDate(selectedDate)}
                </h3>

                {selectedEvents.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    На эту дату нет запланированных событий
                  </p>
                ) : (
                  <div className="space-y-4">
                    {selectedEvents.map((event, index) => {
                      const typeInfo = getEventTypeInfo(event.type);
                      return (
                        <div
                          key={index}
                          className={`p-4 rounded-xl border-l-4 ${typeInfo.bgColor} ${typeInfo.borderColor}`}
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <span className={`text-xs font-medium ${typeInfo.textColor}`}>
                                  {typeInfo.name}
                                </span>
                                {event.priority && getPriorityBadge(event.priority)}
                              </div>
                              <h4 className="font-semibold text-gray-900">{event.title || event.name}</h4>
                              {event.courseName && (
                                <p className="text-sm text-gray-600 mt-1">{event.courseName}</p>
                              )}
                              {event.description && (
                                <p className="text-sm text-gray-500 mt-1">{event.description}</p>
                              )}
                              {event.location && (
                                <p className="text-sm text-gray-500 mt-1 flex items-center">
                                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                  </svg>
                                  {event.location}
                                </p>
                              )}
                            </div>
                            {event.time && (
                              <div className="text-right">
                                <span className="text-lg font-bold text-gray-900">{event.time}</span>
                                {event.duration && (
                                  <p className="text-sm text-gray-500">{event.duration} мин</p>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming deadlines */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <svg className="w-5 h-5 text-orange-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Ближайшие дедлайны
              </h3>

              {upcomingDeadlines.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  Нет дедлайнов в ближайшие 2 недели
                </p>
              ) : (
                <div className="space-y-3">
                  {upcomingDeadlines.map(deadline => {
                    const daysLeft = getDaysUntilDeadline(deadline.date);
                    let urgencyClass = 'text-green-600 bg-green-50';
                    if (daysLeft <= 1) {
                      urgencyClass = 'text-red-600 bg-red-50';
                    } else if (daysLeft <= 3) {
                      urgencyClass = 'text-orange-600 bg-orange-50';
                    }

                    return (
                      <Link
                        key={deadline.id}
                        to={`/assignments/${deadline.id}`}
                        className="block p-3 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 truncate">{deadline.title}</h4>
                            <p className="text-sm text-gray-500 truncate">{deadline.courseName}</p>
                          </div>
                          <div className={`ml-2 px-2 py-1 rounded-lg text-xs font-medium ${urgencyClass}`}>
                            {daysLeft === 0 ? 'Сегодня' : daysLeft === 1 ? 'Завтра' : `${daysLeft} дн.`}
                          </div>
                        </div>
                        <div className="flex items-center mt-2 text-xs text-gray-400">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {deadline.time}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Holidays info */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Праздники Кыргызстана
              </h3>

              <div className="space-y-3">
                {holidays
                  .filter(h => {
                    const holidayDate = new Date(h.date);
                    const today = new Date();
                    return holidayDate >= today;
                  })
                  .slice(0, 5)
                  .map(holiday => (
                    <div
                      key={holiday.id}
                      className="flex items-center justify-between p-3 bg-red-50 rounded-xl"
                    >
                      <div>
                        <h4 className="font-medium text-gray-900">{holiday.name}</h4>
                        <p className="text-sm text-gray-500">{holiday.description}</p>
                      </div>
                      <span className="text-sm text-red-600 font-medium whitespace-nowrap ml-2">
                        {new Date(holiday.date).toLocaleDateString('ru-RU', {
                          day: 'numeric',
                          month: 'short'
                        })}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Quick stats */}
            <div className="bg-gradient-to-br from-purple-500 to-lavender-500 rounded-2xl shadow-soft p-6 text-white">
              <h3 className="text-lg font-bold mb-4">Статистика</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-purple-100">Дедлайнов на этой неделе</span>
                  <span className="text-2xl font-bold">
                    {upcomingDeadlines.filter(d => getDaysUntilDeadline(d.date) <= 7).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-100">Срочных (до 3 дней)</span>
                  <span className="text-2xl font-bold">
                    {upcomingDeadlines.filter(d => getDaysUntilDeadline(d.date) <= 3).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-100">Праздников в этом месяце</span>
                  <span className="text-2xl font-bold">
                    {holidays.filter(h => {
                      const d = new Date(h.date);
                      const now = new Date();
                      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
                    }).length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Главный компонент - выбирает что показывать в зависимости от роли
export default function CalendarPage() {
  const { user } = useAuth();

  // Преподавателям показываем расписание занятий
  if (user?.role === 'teacher') {
    return <TeacherSchedulePage />;
  }

  // Студентам показываем обычный календарь
  return <StudentCalendarPage />;
}
