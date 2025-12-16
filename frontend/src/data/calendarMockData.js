// Mock-данные для календаря и уведомлений

// Праздники Кыргызстана на 2025 год
export const holidays = [
  {
    id: 1,
    date: '2025-01-01',
    name: 'Новый год',
    type: 'holiday',
    description: 'Государственный праздник'
  },
  {
    id: 2,
    date: '2025-01-07',
    name: 'Рождество',
    type: 'holiday',
    description: 'Православное Рождество'
  },
  {
    id: 3,
    date: '2025-02-23',
    name: 'День защитника Отечества',
    type: 'holiday',
    description: 'Государственный праздник'
  },
  {
    id: 4,
    date: '2025-03-08',
    name: 'Международный женский день',
    type: 'holiday',
    description: 'Государственный праздник'
  },
  {
    id: 5,
    date: '2025-03-21',
    name: 'Нооруз',
    type: 'holiday',
    description: 'Праздник весеннего равноденствия'
  },
  {
    id: 6,
    date: '2025-03-30',
    name: 'Орозо айт',
    type: 'holiday',
    description: 'Праздник разговения (дата примерная)'
  },
  {
    id: 7,
    date: '2025-05-01',
    name: 'День труда',
    type: 'holiday',
    description: 'Международный день трудящихся'
  },
  {
    id: 8,
    date: '2025-05-05',
    name: 'День Конституции',
    type: 'holiday',
    description: 'День Конституции Кыргызской Республики'
  },
  {
    id: 9,
    date: '2025-05-09',
    name: 'День Победы',
    type: 'holiday',
    description: 'День Победы в Великой Отечественной войне'
  },
  {
    id: 10,
    date: '2025-06-06',
    name: 'Курман айт',
    type: 'holiday',
    description: 'Праздник жертвоприношения (дата примерная)'
  },
  {
    id: 11,
    date: '2025-08-31',
    name: 'День независимости',
    type: 'holiday',
    description: 'День независимости Кыргызской Республики'
  },
  {
    id: 12,
    date: '2025-11-07',
    name: 'День истории и памяти предков',
    type: 'holiday',
    description: 'Государственный праздник'
  },
  {
    id: 13,
    date: '2025-11-08',
    name: 'День истории и памяти предков',
    type: 'holiday',
    description: 'Государственный праздник (продолжение)'
  },
  // Декабрь 2024 - для отображения в текущем месяце
  {
    id: 14,
    date: '2024-12-31',
    name: 'Новый год (канун)',
    type: 'holiday',
    description: 'Канун Нового года'
  }
];

// Функция для генерации дат относительно текущей даты
const getRelativeDate = (daysFromNow) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0];
};

// Дедлайны заданий
export const deadlines = [
  {
    id: 1,
    date: getRelativeDate(2), // через 2 дня
    title: 'Практика: Калькулятор на Python',
    courseId: 1,
    courseName: 'Python для начинающих',
    type: 'deadline',
    priority: 'high',
    time: '23:59'
  },
  {
    id: 2,
    date: getRelativeDate(5),
    title: 'Лабораторная работа №3',
    courseId: 2,
    courseName: 'Алгоритмы и структуры данных',
    type: 'deadline',
    priority: 'medium',
    time: '18:00'
  },
  {
    id: 3,
    date: getRelativeDate(7),
    title: 'Эссе: Будущее ИИ',
    courseId: 3,
    courseName: 'Введение в ML',
    type: 'deadline',
    priority: 'medium',
    time: '23:59'
  },
  {
    id: 4,
    date: getRelativeDate(10),
    title: 'Проект: Веб-приложение',
    courseId: 4,
    courseName: 'React разработка',
    type: 'deadline',
    priority: 'high',
    time: '23:59'
  },
  {
    id: 5,
    date: getRelativeDate(14),
    title: 'Тест по базам данных',
    courseId: 5,
    courseName: 'Базы данных SQL',
    type: 'deadline',
    priority: 'low',
    time: '12:00'
  },
  {
    id: 6,
    date: getRelativeDate(1), // завтра
    title: 'Домашнее задание: Функции',
    courseId: 1,
    courseName: 'Python для начинающих',
    type: 'deadline',
    priority: 'high',
    time: '23:59'
  },
  {
    id: 7,
    date: getRelativeDate(3), // через 3 дня (для уведомления)
    title: 'Курсовой проект: Часть 1',
    courseId: 6,
    courseName: 'Программная инженерия',
    type: 'deadline',
    priority: 'high',
    time: '18:00'
  }
];

// События (занятия, консультации и т.д.)
export const events = [
  {
    id: 1,
    date: getRelativeDate(0), // сегодня
    title: 'Лекция: ООП в Python',
    courseId: 1,
    courseName: 'Python для начинающих',
    type: 'lecture',
    time: '10:00',
    duration: 90,
    location: 'Аудитория 301'
  },
  {
    id: 2,
    date: getRelativeDate(0),
    title: 'Практикум: React Hooks',
    courseId: 4,
    courseName: 'React разработка',
    type: 'practice',
    time: '14:00',
    duration: 120,
    location: 'Компьютерный класс 205'
  },
  {
    id: 3,
    date: getRelativeDate(1),
    title: 'Консультация преподавателя',
    courseId: 1,
    courseName: 'Python для начинающих',
    type: 'consultation',
    time: '16:00',
    duration: 60,
    location: 'Онлайн (Zoom)'
  },
  {
    id: 4,
    date: getRelativeDate(2),
    title: 'Лекция: Сортировки',
    courseId: 2,
    courseName: 'Алгоритмы и структуры данных',
    type: 'lecture',
    time: '09:00',
    duration: 90,
    location: 'Аудитория 401'
  },
  {
    id: 5,
    date: getRelativeDate(3),
    title: 'Вебинар: Карьера в IT',
    courseId: null,
    courseName: null,
    type: 'webinar',
    time: '18:00',
    duration: 60,
    location: 'Онлайн'
  }
];

// Уведомления
export const notifications = [
  {
    id: 1,
    type: 'new_assignment',
    title: 'Новое задание',
    message: 'Преподаватель опубликовал задание "Практика: Калькулятор на Python"',
    courseId: 1,
    courseName: 'Python для начинающих',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 минут назад
    read: false,
    link: '/assignments/1'
  },
  {
    id: 2,
    type: 'deadline_warning',
    title: 'Скоро дедлайн!',
    message: 'До сдачи "Домашнее задание: Функции" осталось менее 24 часов',
    courseId: 1,
    courseName: 'Python для начинающих',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 часа назад
    read: false,
    priority: 'high',
    link: '/assignments/2'
  },
  {
    id: 3,
    type: 'deadline_warning',
    title: 'Дедлайн через 3 дня',
    message: 'Напоминание: сдать "Курсовой проект: Часть 1" нужно через 3 дня',
    courseId: 6,
    courseName: 'Программная инженерия',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 часов назад
    read: false,
    priority: 'medium',
    link: '/assignments/7'
  },
  {
    id: 4,
    type: 'grade_posted',
    title: 'Оценка выставлена',
    message: 'Вы получили 92 балла за "Лабораторная работа №2"',
    courseId: 2,
    courseName: 'Алгоритмы и структуры данных',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 день назад
    read: true,
    link: '/grades'
  },
  {
    id: 5,
    type: 'new_material',
    title: 'Новый материал',
    message: 'Добавлены видеолекции по теме "React Hooks"',
    courseId: 4,
    courseName: 'React разработка',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 дня назад
    read: true,
    link: '/courses/4'
  },
  {
    id: 6,
    type: 'announcement',
    title: 'Объявление',
    message: 'Изменение расписания: занятие перенесено на 14:00',
    courseId: 1,
    courseName: 'Python для начинающих',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 дня назад
    read: true,
    link: '/courses/1'
  },
  {
    id: 7,
    type: 'new_quiz',
    title: 'Новый тест',
    message: 'Преподаватель опубликовал тест "Основы SQL"',
    courseId: 5,
    courseName: 'Базы данных SQL',
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 минут назад
    read: false,
    link: '/quiz/3'
  }
];

// Типы событий с иконками и цветами
export const eventTypes = {
  holiday: {
    name: 'Праздник',
    color: 'red',
    bgColor: 'bg-red-100',
    textColor: 'text-red-600',
    borderColor: 'border-red-300'
  },
  deadline: {
    name: 'Дедлайн',
    color: 'orange',
    bgColor: 'bg-orange-100',
    textColor: 'text-orange-600',
    borderColor: 'border-orange-300'
  },
  lecture: {
    name: 'Лекция',
    color: 'blue',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-600',
    borderColor: 'border-blue-300'
  },
  practice: {
    name: 'Практика',
    color: 'green',
    bgColor: 'bg-green-100',
    textColor: 'text-green-600',
    borderColor: 'border-green-300'
  },
  consultation: {
    name: 'Консультация',
    color: 'purple',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-600',
    borderColor: 'border-purple-300'
  },
  webinar: {
    name: 'Вебинар',
    color: 'cyan',
    bgColor: 'bg-cyan-100',
    textColor: 'text-cyan-600',
    borderColor: 'border-cyan-300'
  }
};

// Типы уведомлений
export const notificationTypes = {
  new_assignment: {
    name: 'Новое задание',
    icon: 'clipboard',
    color: 'purple'
  },
  deadline_warning: {
    name: 'Предупреждение о дедлайне',
    icon: 'clock',
    color: 'orange'
  },
  grade_posted: {
    name: 'Оценка',
    icon: 'star',
    color: 'green'
  },
  new_material: {
    name: 'Новый материал',
    icon: 'book',
    color: 'blue'
  },
  announcement: {
    name: 'Объявление',
    icon: 'megaphone',
    color: 'gray'
  },
  new_quiz: {
    name: 'Новый тест',
    icon: 'quiz',
    color: 'indigo'
  }
};

// Вспомогательные функции
export const getEventsForDate = (date) => {
  const dateStr = typeof date === 'string' ? date : date.toISOString().split('T')[0];

  const dayEvents = events.filter(e => e.date === dateStr);
  const dayDeadlines = deadlines.filter(d => d.date === dateStr);
  const dayHolidays = holidays.filter(h => h.date === dateStr);

  return [...dayHolidays, ...dayDeadlines, ...dayEvents];
};

export const getUpcomingDeadlines = (days = 7) => {
  const today = new Date();
  const futureDate = new Date();
  futureDate.setDate(today.getDate() + days);

  return deadlines.filter(d => {
    const deadlineDate = new Date(d.date);
    return deadlineDate >= today && deadlineDate <= futureDate;
  }).sort((a, b) => new Date(a.date) - new Date(b.date));
};

export const getUnreadNotifications = () => {
  return notifications.filter(n => !n.read);
};

export const isHoliday = (date) => {
  const dateStr = typeof date === 'string' ? date : date.toISOString().split('T')[0];
  return holidays.some(h => h.date === dateStr);
};

export const getDaysUntilDeadline = (deadlineDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadline = new Date(deadlineDate);
  deadline.setHours(0, 0, 0, 0);
  const diffTime = deadline - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// Расписание преподавателя (еженедельное)
export const teacherSchedule = [
  // Понедельник (1)
  {
    id: 1,
    dayOfWeek: 1,
    time: '09:00',
    endTime: '10:30',
    duration: 90,
    title: 'Python для начинающих',
    type: 'lecture',
    group: 'ПИ-21',
    studentsCount: 28,
    location: 'Аудитория 301',
    courseId: 1
  },
  {
    id: 2,
    dayOfWeek: 1,
    time: '11:00',
    endTime: '12:30',
    duration: 90,
    title: 'Алгоритмы и структуры данных',
    type: 'lecture',
    group: 'ПИ-22',
    studentsCount: 32,
    location: 'Аудитория 401',
    courseId: 2
  },
  {
    id: 3,
    dayOfWeek: 1,
    time: '14:00',
    endTime: '15:30',
    duration: 90,
    title: 'Python для начинающих',
    type: 'practice',
    group: 'ПИ-21 (подгруппа 1)',
    studentsCount: 14,
    location: 'Компьютерный класс 205',
    courseId: 1
  },
  // Вторник (2)
  {
    id: 4,
    dayOfWeek: 2,
    time: '09:00',
    endTime: '10:30',
    duration: 90,
    title: 'Введение в ML',
    type: 'lecture',
    group: 'ПИ-31',
    studentsCount: 25,
    location: 'Аудитория 501',
    courseId: 3
  },
  {
    id: 5,
    dayOfWeek: 2,
    time: '11:00',
    endTime: '12:30',
    duration: 90,
    title: 'Python для начинающих',
    type: 'practice',
    group: 'ПИ-21 (подгруппа 2)',
    studentsCount: 14,
    location: 'Компьютерный класс 205',
    courseId: 1
  },
  {
    id: 6,
    dayOfWeek: 2,
    time: '16:00',
    endTime: '17:00',
    duration: 60,
    title: 'Консультация',
    type: 'consultation',
    group: 'Все группы',
    studentsCount: null,
    location: 'Кабинет 312 / Онлайн (Zoom)',
    courseId: null
  },
  // Среда (3)
  {
    id: 7,
    dayOfWeek: 3,
    time: '09:00',
    endTime: '10:30',
    duration: 90,
    title: 'Алгоритмы и структуры данных',
    type: 'practice',
    group: 'ПИ-22 (подгруппа 1)',
    studentsCount: 16,
    location: 'Компьютерный класс 207',
    courseId: 2
  },
  {
    id: 8,
    dayOfWeek: 3,
    time: '11:00',
    endTime: '12:30',
    duration: 90,
    title: 'Алгоритмы и структуры данных',
    type: 'practice',
    group: 'ПИ-22 (подгруппа 2)',
    studentsCount: 16,
    location: 'Компьютерный класс 207',
    courseId: 2
  },
  {
    id: 9,
    dayOfWeek: 3,
    time: '14:00',
    endTime: '15:30',
    duration: 90,
    title: 'Введение в ML',
    type: 'practice',
    group: 'ПИ-31',
    studentsCount: 25,
    location: 'Компьютерный класс 301',
    courseId: 3
  },
  // Четверг (4)
  {
    id: 10,
    dayOfWeek: 4,
    time: '09:00',
    endTime: '10:30',
    duration: 90,
    title: 'Python для начинающих',
    type: 'lecture',
    group: 'ПИ-21',
    studentsCount: 28,
    location: 'Аудитория 301',
    courseId: 1
  },
  {
    id: 11,
    dayOfWeek: 4,
    time: '11:00',
    endTime: '12:30',
    duration: 90,
    title: 'Базы данных SQL',
    type: 'lecture',
    group: 'ПИ-22',
    studentsCount: 32,
    location: 'Аудитория 401',
    courseId: 5
  },
  // Пятница (5)
  {
    id: 12,
    dayOfWeek: 5,
    time: '09:00',
    endTime: '10:30',
    duration: 90,
    title: 'Введение в ML',
    type: 'lecture',
    group: 'ПИ-31',
    studentsCount: 25,
    location: 'Аудитория 501',
    courseId: 3
  },
  {
    id: 13,
    dayOfWeek: 5,
    time: '11:00',
    endTime: '12:30',
    duration: 90,
    title: 'Базы данных SQL',
    type: 'practice',
    group: 'ПИ-22',
    studentsCount: 32,
    location: 'Компьютерный класс 205',
    courseId: 5
  },
  {
    id: 14,
    dayOfWeek: 5,
    time: '14:00',
    endTime: '15:00',
    duration: 60,
    title: 'Консультация по курсовым',
    type: 'consultation',
    group: 'ПИ-31',
    studentsCount: null,
    location: 'Кабинет 312',
    courseId: null
  }
];

// Получить расписание на конкретный день недели
export const getTeacherScheduleForDay = (dayOfWeek) => {
  return teacherSchedule
    .filter(lesson => lesson.dayOfWeek === dayOfWeek)
    .sort((a, b) => a.time.localeCompare(b.time));
};

// Получить расписание на неделю
export const getTeacherWeekSchedule = () => {
  const weekDays = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
  const schedule = {};

  for (let day = 1; day <= 5; day++) {
    schedule[day] = {
      name: weekDays[day],
      lessons: getTeacherScheduleForDay(day)
    };
  }

  return schedule;
};

// Статистика преподавателя
export const getTeacherStats = () => {
  const totalLessons = teacherSchedule.length;
  const lectures = teacherSchedule.filter(l => l.type === 'lecture').length;
  const practices = teacherSchedule.filter(l => l.type === 'practice').length;
  const consultations = teacherSchedule.filter(l => l.type === 'consultation').length;
  const totalHours = teacherSchedule.reduce((sum, l) => sum + l.duration, 0) / 60;
  const uniqueGroups = [...new Set(teacherSchedule.filter(l => l.group !== 'Все группы').map(l => l.group.split(' (')[0]))];

  return {
    totalLessons,
    lectures,
    practices,
    consultations,
    totalHours,
    groupsCount: uniqueGroups.length
  };
};
