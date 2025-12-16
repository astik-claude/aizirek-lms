// Моковые данные для администратора

export const institutionStats = {
  totalUsers: 2847,
  totalStudents: 2245,
  totalTeachers: 89,
  totalCourses: 156,
  activeCourses: 124,
  totalEnrollments: 8934,
  averageCompletion: 72,
  storageUsed: 342, // GB
  storageLimit: 1000, // GB
};

export const recentUsers = [
  {
    id: 1,
    name: 'Бекболот Асанов',
    email: 'b.asanov@example.com',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Bekbolot',
    registeredAt: '2 часа назад',
    status: 'active',
  },
  {
    id: 2,
    name: 'Айгерим Токтомушева',
    email: 'a.toktomushe@example.com',
    role: 'teacher',
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aigerim',
    registeredAt: '5 часов назад',
    status: 'active',
  },
  {
    id: 3,
    name: 'Нурбек Исаков',
    email: 'n.isakov@example.com',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Nurbek',
    registeredAt: '1 день назад',
    status: 'active',
  },
];

export const popularCourses = [
  {
    id: 1,
    title: 'Введение в программирование на Python',
    instructor: 'Эрмек Бакиров',
    students: 234,
    rating: 4.8,
    revenue: 45600,
    category: 'Программирование',
  },
  {
    id: 2,
    title: 'Машинное обучение',
    instructor: 'Азамат Жумабеков',
    students: 312,
    rating: 4.9,
    revenue: 62400,
    category: 'Data Science',
  },
  {
    id: 3,
    title: 'Цифровой маркетинг',
    instructor: 'Жылдыз Касымова',
    students: 278,
    rating: 4.6,
    revenue: 41700,
    category: 'Маркетинг',
  },
];

export const systemActivity = [
  {
    id: 1,
    user: 'Эрмек Бакиров',
    action: 'Создал новый курс "DevOps практики"',
    time: '30 минут назад',
    type: 'course',
    icon: 'book',
  },
  {
    id: 2,
    user: 'Система',
    action: 'Автоматический бэкап базы данных выполнен',
    time: '2 часа назад',
    type: 'system',
    icon: 'database',
  },
  {
    id: 3,
    user: 'Гульнара Сыдыкова',
    action: 'Обновила программу курса "React"',
    time: '3 часа назад',
    type: 'update',
    icon: 'edit',
  },
  {
    id: 4,
    user: 'Система',
    action: '156 новых регистраций за последние 24 часа',
    time: '5 часов назад',
    type: 'user',
    icon: 'users',
  },
];

export const monthlyStats = {
  labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт'],
  enrollments: [245, 312, 289, 401, 378, 456, 502, 489, 567, 634],
  completions: [98, 145, 134, 189, 167, 201, 234, 223, 267, 298],
  revenue: [45, 58, 52, 71, 68, 82, 91, 88, 102, 115], // тысячи
};

export const departments = [
  {
    id: 1,
    name: 'Факультет IT',
    courses: 45,
    students: 892,
    teachers: 23,
    completion: 78,
  },
  {
    id: 2,
    name: 'Факультет бизнеса',
    courses: 38,
    students: 654,
    teachers: 18,
    completion: 72,
  },
  {
    id: 3,
    name: 'Факультет дизайна',
    courses: 31,
    students: 487,
    teachers: 15,
    completion: 81,
  },
  {
    id: 4,
    name: 'Факультет маркетинга',
    courses: 42,
    students: 712,
    teachers: 19,
    completion: 69,
  },
];
