// Mock-данные для учебных организаций

export const organizations = [
  {
    id: 1,
    name: 'Кыргызский государственный технический университет',
    shortName: 'КГТУ',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=KGTU&backgroundColor=3B82F6',
    description: 'Ведущий технический университет Кыргызстана, предоставляющий качественное образование в области инженерии, IT и технических наук.',
    website: 'https://kgtu.kg',
    contactEmail: 'info@kgtu.kg',
    contactPhone: '+996 312 54 50 00',
    address: 'г. Бишкек, пр. Мира 66',
    adminId: 101, // ID пользователя org_admin
    stats: {
      students: 2450,
      teachers: 85,
      courses: 42,
      completionRate: 78,
    },
    rating: 2450, // Рейтинг = количество студентов
    createdAt: '2023-01-15',
    status: 'active',
    settings: {
      allowPublicCourses: true,
      requireApproval: true,
      enableCertificates: true,
    },
  },
  {
    id: 2,
    name: 'Международный университет инноваций',
    shortName: 'МУИ',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=MUI&backgroundColor=8B5CF6',
    description: 'Современный университет с фокусом на инновационные технологии, предпринимательство и международное сотрудничество.',
    website: 'https://mui.kg',
    contactEmail: 'contact@mui.kg',
    contactPhone: '+996 312 90 12 34',
    address: 'г. Бишкек, ул. Раззакова 15',
    adminId: 102,
    stats: {
      students: 1890,
      teachers: 67,
      courses: 35,
      completionRate: 82,
    },
    rating: 1890,
    createdAt: '2023-03-20',
    status: 'active',
    settings: {
      allowPublicCourses: true,
      requireApproval: false,
      enableCertificates: true,
    },
  },
  {
    id: 3,
    name: 'Академия IT и Дизайна',
    shortName: 'АИД',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=AID&backgroundColor=10B981',
    description: 'Специализированная академия по подготовке IT-специалистов и дизайнеров с практическим подходом к обучению.',
    website: 'https://aid.kg',
    contactEmail: 'hello@aid.kg',
    contactPhone: '+996 555 12 34 56',
    address: 'г. Бишкек, ул. Токтогула 123',
    adminId: 103,
    stats: {
      students: 1567,
      teachers: 52,
      courses: 28,
      completionRate: 85,
    },
    rating: 1567,
    createdAt: '2023-05-10',
    status: 'active',
    settings: {
      allowPublicCourses: true,
      requireApproval: true,
      enableCertificates: true,
    },
  },
  {
    id: 4,
    name: 'Центр бизнес-образования Ала-Тоо',
    shortName: 'ЦБО',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=CBO&backgroundColor=F59E0B',
    description: 'Бизнес-школа с программами MBA, маркетинга, финансов и управления проектами для профессионалов.',
    website: 'https://alatoo-business.kg',
    contactEmail: 'info@alatoo-business.kg',
    contactPhone: '+996 312 88 77 66',
    address: 'г. Бишкек, пр. Чуй 265',
    adminId: 104,
    stats: {
      students: 1234,
      teachers: 45,
      courses: 22,
      completionRate: 80,
    },
    rating: 1234,
    createdAt: '2023-02-28',
    status: 'active',
    settings: {
      allowPublicCourses: false,
      requireApproval: true,
      enableCertificates: true,
    },
  },
  {
    id: 5,
    name: 'Ошский политехнический институт',
    shortName: 'ОПИ',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=OPI&backgroundColor=EF4444',
    description: 'Региональный технический институт, обеспечивающий качественное инженерное образование на юге Кыргызстана.',
    website: 'https://opi.kg',
    contactEmail: 'office@opi.kg',
    contactPhone: '+996 3222 5 43 21',
    address: 'г. Ош, ул. Ленина 331',
    adminId: 105,
    stats: {
      students: 1123,
      teachers: 41,
      courses: 25,
      completionRate: 75,
    },
    rating: 1123,
    createdAt: '2023-04-05',
    status: 'active',
    settings: {
      allowPublicCourses: true,
      requireApproval: true,
      enableCertificates: true,
    },
  },
  {
    id: 6,
    name: 'Институт языков и культуры',
    shortName: 'ИЯК',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=IYK&backgroundColor=EC4899',
    description: 'Институт специализируется на изучении иностранных языков, культурологии и международных коммуникаций.',
    website: 'https://language-institute.kg',
    contactEmail: 'info@language-institute.kg',
    contactPhone: '+996 312 66 55 44',
    address: 'г. Бишкек, ул. Исанова 42',
    adminId: 106,
    stats: {
      students: 987,
      teachers: 38,
      courses: 31,
      completionRate: 88,
    },
    rating: 987,
    createdAt: '2023-06-12',
    status: 'active',
    settings: {
      allowPublicCourses: true,
      requireApproval: false,
      enableCertificates: true,
    },
  },
  {
    id: 7,
    name: 'Медицинская академия Манас',
    shortName: 'МАМ',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=MAM&backgroundColor=06B6D4',
    description: 'Специализированная медицинская академия с современными программами обучения врачей и медицинского персонала.',
    website: 'https://manas-med.kg',
    contactEmail: 'admin@manas-med.kg',
    contactPhone: '+996 312 77 88 99',
    address: 'г. Бишкек, ул. Ахунбаева 92',
    adminId: 107,
    stats: {
      students: 856,
      teachers: 34,
      courses: 18,
      completionRate: 82,
    },
    rating: 856,
    createdAt: '2023-07-20',
    status: 'active',
    settings: {
      allowPublicCourses: false,
      requireApproval: true,
      enableCertificates: true,
    },
  },
];

// Функция для получения организации по ID
export const getOrganizationById = (id) => {
  return organizations.find(org => org.id === id);
};

// Функция для получения организации по adminId
export const getOrganizationByAdminId = (adminId) => {
  return organizations.find(org => org.adminId === adminId);
};

// Функция для получения топ организаций по рейтингу
export const getTopOrganizations = (limit = 6) => {
  return [...organizations]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};

// Функция для получения статистики всех организаций
export const getOrganizationsStats = () => {
  return {
    totalOrganizations: organizations.length,
    totalStudents: organizations.reduce((sum, org) => sum + org.stats.students, 0),
    totalTeachers: organizations.reduce((sum, org) => sum + org.stats.teachers, 0),
    totalCourses: organizations.reduce((sum, org) => sum + org.stats.courses, 0),
    averageCompletionRate: Math.round(
      organizations.reduce((sum, org) => sum + org.stats.completionRate, 0) / organizations.length
    ),
  };
};

// Mock-данные для активности организаций (для админской панели)
export const organizationActivity = [
  {
    id: 1,
    organizationId: 1,
    organizationName: 'КГТУ',
    action: 'Добавлен новый курс',
    details: 'Алгоритмы и структуры данных',
    timestamp: '2024-01-15T10:30:00',
    type: 'course_added',
  },
  {
    id: 2,
    organizationId: 2,
    organizationName: 'МУИ',
    action: 'Зарегистрирован новый преподаватель',
    details: 'Азамат Токтомушев',
    timestamp: '2024-01-15T09:15:00',
    type: 'teacher_added',
  },
  {
    id: 3,
    organizationId: 3,
    organizationName: 'АИД',
    action: 'Достигнут рубеж',
    details: '1500 студентов',
    timestamp: '2024-01-14T16:45:00',
    type: 'milestone',
  },
  {
    id: 4,
    organizationId: 4,
    organizationName: 'ЦБО',
    action: 'Обновлены настройки',
    details: 'Включены публичные курсы',
    timestamp: '2024-01-14T14:20:00',
    type: 'settings_updated',
  },
  {
    id: 5,
    organizationId: 5,
    organizationName: 'ОПИ',
    action: 'Добавлен новый курс',
    details: 'Основы электротехники',
    timestamp: '2024-01-13T11:00:00',
    type: 'course_added',
  },
];
