import { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { holidays, deadlines, events, eventTypes, getEventsForDate, getDaysUntilDeadline } from '../data/calendarMockData';

const DAYS_OF_WEEK = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

export default function Calendar({ onDateSelect, selectedDate, compact = false }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewingDate, setViewingDate] = useState(selectedDate || null);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  // Получить дни месяца
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    // Начало недели с понедельника
    let startDayOfWeek = firstDay.getDay() - 1;
    if (startDayOfWeek < 0) startDayOfWeek = 6;

    const days = [];

    // Дни предыдущего месяца
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, prevMonthLastDay - i),
        isCurrentMonth: false
      });
    }

    // Дни текущего месяца
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        date: new Date(year, month, i),
        isCurrentMonth: true
      });
    }

    // Дни следующего месяца
    const remainingDays = 42 - days.length; // 6 недель
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: new Date(year, month + 1, i),
        isCurrentMonth: false
      });
    }

    return days;
  };

  const days = useMemo(() => getDaysInMonth(currentDate), [currentDate]);

  // Навигация по месяцам
  const goToPrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Проверка дня
  const isToday = (date) => {
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date) => {
    return viewingDate && date.toDateString() === new Date(viewingDate).toDateString();
  };

  const isWeekend = (date) => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  // Получить события для дня
  const getDateEvents = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return getEventsForDate(dateStr);
  };

  // Обработка клика по дню
  const handleDateClick = (date, dayEvents) => {
    setViewingDate(date);
    if (onDateSelect) {
      onDateSelect(date, dayEvents);
    }
  };

  // Получить цвет точки для типа события
  const getEventDotColor = (eventType) => {
    switch (eventType) {
      case 'holiday':
        return 'bg-red-500';
      case 'deadline':
        return 'bg-orange-500';
      case 'lecture':
        return 'bg-blue-500';
      case 'practice':
        return 'bg-green-500';
      case 'consultation':
        return 'bg-purple-500';
      case 'webinar':
        return 'bg-cyan-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className={`bg-white rounded-2xl shadow-soft ${compact ? 'p-4' : 'p-6'}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h2 className={`font-bold text-gray-900 ${compact ? 'text-lg' : 'text-xl'}`}>
            {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          {!compact && (
            <button
              onClick={goToToday}
              className="text-sm text-purple-600 hover:text-purple-700 font-medium"
            >
              Сегодня
            </button>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={goToPrevMonth}
            className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={goToNextMonth}
            className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Days of week */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS_OF_WEEK.map((day, index) => (
          <div
            key={day}
            className={`text-center text-sm font-medium py-2 ${
              index >= 5 ? 'text-red-400' : 'text-gray-500'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const dayEvents = getDateEvents(day.date);
          const hasHoliday = dayEvents.some(e => e.type === 'holiday');
          const hasDeadline = dayEvents.some(e => e.type === 'deadline');
          const hasEvents = dayEvents.length > 0;

          return (
            <button
              key={index}
              onClick={() => handleDateClick(day.date, dayEvents)}
              className={`
                relative aspect-square flex flex-col items-center justify-center rounded-lg transition-all
                ${!day.isCurrentMonth ? 'text-gray-300' : ''}
                ${isToday(day.date) ? 'bg-gradient-to-br from-purple-500 to-lavender-500 text-white font-bold shadow-lg' : ''}
                ${isSelected(day.date) && !isToday(day.date) ? 'bg-purple-100 ring-2 ring-purple-400' : ''}
                ${hasHoliday && day.isCurrentMonth && !isToday(day.date) ? 'bg-red-50 text-red-600' : ''}
                ${isWeekend(day.date) && day.isCurrentMonth && !hasHoliday && !isToday(day.date) ? 'text-red-400' : ''}
                ${day.isCurrentMonth && !isToday(day.date) && !isSelected(day.date) && !hasHoliday ? 'hover:bg-purple-50' : ''}
                ${compact ? 'text-sm' : ''}
              `}
            >
              <span>{day.date.getDate()}</span>

              {/* Event indicators */}
              {hasEvents && day.isCurrentMonth && (
                <div className={`flex space-x-0.5 ${compact ? 'mt-0.5' : 'mt-1'}`}>
                  {dayEvents.slice(0, 3).map((event, i) => (
                    <span
                      key={i}
                      className={`${compact ? 'w-1 h-1' : 'w-1.5 h-1.5'} rounded-full ${
                        isToday(day.date) ? 'bg-white' : getEventDotColor(event.type)
                      }`}
                    />
                  ))}
                  {dayEvents.length > 3 && (
                    <span className={`${compact ? 'text-[8px]' : 'text-xs'} ${isToday(day.date) ? 'text-white' : 'text-gray-400'}`}>
                      +{dayEvents.length - 3}
                    </span>
                  )}
                </div>
              )}

              {/* Deadline warning badge */}
              {hasDeadline && day.isCurrentMonth && !compact && (
                <div className="absolute -top-1 -right-1">
                  <span className="flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      {!compact && (
        <div className="mt-6 pt-4 border-t border-gray-100">
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span className="text-gray-600">Праздники</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-orange-500"></span>
              <span className="text-gray-600">Дедлайны</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              <span className="text-gray-600">Лекции</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              <span className="text-gray-600">Практики</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

Calendar.propTypes = {
  onDateSelect: PropTypes.func,
  selectedDate: PropTypes.instanceOf(Date),
  compact: PropTypes.bool
};
