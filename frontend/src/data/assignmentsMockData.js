// Mock-данные для модуля заданий

export const assignments = [
  {
    id: 1,
    title: 'Практика: Калькулятор на Python',
    courseId: 1,
    courseName: 'Python для начинающих',
    description: 'Создайте простой калькулятор с использованием условных конструкций',
    type: 'code',
    maxScore: 100,
    dueDate: '2024-10-25T23:59:00',
    createdAt: '2024-10-18T10:00:00',
    status: 'active',
    submissionsCount: 23,
    gradedCount: 15,
    avgScore: 85,
    instructions: `
## Задание

Создайте программу-калькулятор на Python, которая:

1. Запрашивает у пользователя два числа
2. Запрашивает операцию (+, -, *, /)
3. Выполняет вычисление
4. Выводит результат

### Требования:

- Использовать функции для каждой операции
- Обработать деление на ноль
- Проверить корректность ввода операции
- Добавить возможность повторных вычислений

### Критерии оценки:

- **40 баллов** - Базовая функциональность работает
- **25 баллов** - Обработка ошибок
- **20 баллов** - Качество кода
- **15 баллов** - Дополнительные функции

### Формат сдачи:

Загрузите файл \`calculator.py\` с вашим решением.
    `,
    attachments: [
      {
        id: 1,
        name: 'example.py',
        url: '/files/example.py',
        size: '2.1 KB',
      },
      {
        id: 2,
        name: 'test_cases.txt',
        url: '/files/test_cases.txt',
        size: '1.5 KB',
      },
    ],
  },
  {
    id: 2,
    title: 'Эссе: Будущее искусственного интеллекта',
    courseId: 5,
    courseName: 'Machine Learning для начинающих',
    description: 'Напишите эссе о влиянии ИИ на общество',
    type: 'essay',
    maxScore: 100,
    dueDate: '2024-10-28T23:59:00',
    createdAt: '2024-10-15T14:00:00',
    status: 'active',
    submissionsCount: 12,
    gradedCount: 8,
    avgScore: 78,
  },
  {
    id: 3,
    title: 'Проект: Веб-приложение на React',
    courseId: 3,
    courseName: 'React разработка',
    description: 'Создайте полноценное веб-приложение',
    type: 'project',
    maxScore: 150,
    dueDate: '2024-11-05T23:59:00',
    createdAt: '2024-10-20T09:00:00',
    status: 'active',
    submissionsCount: 8,
    gradedCount: 2,
    avgScore: 92,
  },
];

export const assignmentDetail = {
  id: 1,
  title: 'Практика: Калькулятор на Python',
  courseId: 1,
  courseName: 'Python для начинающих',
  instructor: {
    id: 1,
    name: 'Эрмек Бакиров',
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=ErmekBakirov',
  },
  description: 'Создайте простой калькулятор с использованием условных конструкций',
  type: 'code',
  maxScore: 100,
  passingScore: 60,
  dueDate: '2024-10-25T23:59:00',
  createdAt: '2024-10-18T10:00:00',
  updatedAt: '2024-10-19T15:30:00',
  status: 'active',

  instructions: `
## Задание

Создайте программу-калькулятор на Python, которая:

1. Запрашивает у пользователя два числа
2. Запрашивает операцию (+, -, *, /)
3. Выполняет вычисление
4. Выводит результат

### Требования:

- Использовать функции для каждой операции
- Обработать деление на ноль
- Проверить корректность ввода операции
- Добавить возможность повторных вычислений

### Критерии оценки:

- **40 баллов** - Базовая функциональность работает
- **25 баллов** - Обработка ошибок
- **20 баллов** - Качество кода
- **15 баллов** - Дополнительные функции

### Формат сдачи:

Загрузите файл \`calculator.py\` с вашим решением.
  `,

  rubric: [
    {
      id: 1,
      criterion: 'Базовая функциональность',
      maxPoints: 40,
      description: 'Все операции работают корректно',
    },
    {
      id: 2,
      criterion: 'Обработка ошибок',
      maxPoints: 25,
      description: 'Деление на ноль, некорректный ввод',
    },
    {
      id: 3,
      criterion: 'Качество кода',
      maxPoints: 20,
      description: 'Читаемость, комментарии, структура',
    },
    {
      id: 4,
      criterion: 'Дополнительные функции',
      maxPoints: 15,
      description: 'История вычислений, расширенные операции',
    },
  ],

  attachments: [
    {
      id: 1,
      name: 'example.py',
      url: '/files/example.py',
      size: '2.1 KB',
      type: 'application/x-python',
    },
    {
      id: 2,
      name: 'test_cases.txt',
      url: '/files/test_cases.txt',
      size: '1.5 KB',
      type: 'text/plain',
    },
  ],

  settings: {
    allowLateSubmission: true,
    latePenalty: 10, // процентов в день
    maxAttempts: 3,
    allowedFileTypes: ['.py', '.ipynb'],
    maxFileSize: 10, // MB
  },

  stats: {
    totalStudents: 45,
    submissionsCount: 23,
    gradedCount: 15,
    pendingCount: 8,
    avgScore: 85,
    highestScore: 98,
    lowestScore: 45,
    onTimeSubmissions: 20,
    lateSubmissions: 3,
  },

  // Для студента - его сдача
  studentSubmission: {
    id: 1,
    submittedAt: '2024-10-24T18:30:00',
    status: 'graded', // submitted, graded, late
    score: 88,
    feedback: 'Отличная работа! Код чистый и хорошо структурирован. Добавьте обработку дробных чисел для улучшения.',
    files: [
      {
        id: 1,
        name: 'calculator.py',
        url: '/submissions/calculator.py',
        size: '3.2 KB',
        uploadedAt: '2024-10-24T18:30:00',
      },
    ],
    attempts: 1,
    gradedAt: '2024-10-25T10:15:00',
    gradedBy: 'Алексей Иванов',
  },
};

// Сданные работы для проверки (для преподавателя)
export const submissions = [
  {
    id: 1,
    assignmentId: 1,
    assignmentTitle: 'Практика: Калькулятор на Python',
    student: {
      id: 1,
      name: 'Нурбек Исаков',
      email: 'nurbek@example.com',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Nurbek',
    },
    submittedAt: '2024-10-24T18:30:00',
    status: 'pending', // pending, graded, late
    isLate: false,
    attemptNumber: 1,
    files: [
      {
        id: 1,
        name: 'calculator.py',
        url: '/submissions/calculator.py',
        size: '3.2 KB',
      },
    ],
    score: null,
    feedback: null,
  },
  {
    id: 2,
    assignmentId: 1,
    assignmentTitle: 'Практика: Калькулятор на Python',
    student: {
      id: 2,
      name: 'Айжан Абдыкадырова',
      email: 'aizhan@example.com',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aizhan',
    },
    submittedAt: '2024-10-23T14:20:00',
    status: 'graded',
    isLate: false,
    attemptNumber: 1,
    files: [
      {
        id: 2,
        name: 'my_calculator.py',
        url: '/submissions/my_calculator.py',
        size: '2.8 KB',
      },
    ],
    score: 92,
    feedback: 'Превосходная работа! Все требования выполнены.',
    gradedAt: '2024-10-24T09:15:00',
  },
  {
    id: 3,
    assignmentId: 1,
    assignmentTitle: 'Практика: Калькулятор на Python',
    student: {
      id: 3,
      name: 'Азамат Жумабеков',
      email: 'azamat@example.com',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Azamat',
    },
    submittedAt: '2024-10-26T02:15:00',
    status: 'pending',
    isLate: true,
    attemptNumber: 2,
    files: [
      {
        id: 3,
        name: 'calc.py',
        url: '/submissions/calc.py',
        size: '4.1 KB',
      },
    ],
    score: null,
    feedback: null,
  },
  {
    id: 4,
    assignmentId: 1,
    assignmentTitle: 'Практика: Калькулятор на Python',
    student: {
      id: 4,
      name: 'Айгуль Омурова',
      email: 'aigul@example.com',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aigul',
    },
    submittedAt: '2024-10-22T21:45:00',
    status: 'graded',
    isLate: false,
    attemptNumber: 1,
    files: [
      {
        id: 4,
        name: 'calculator.py',
        url: '/submissions/calculator_anna.py',
        size: '3.5 KB',
      },
    ],
    score: 78,
    feedback: 'Хорошая работа, но не хватает обработки некоторых ошибок.',
    gradedAt: '2024-10-23T11:30:00',
  },
  {
    id: 5,
    assignmentId: 1,
    assignmentTitle: 'Практика: Калькулятор на Python',
    student: {
      id: 5,
      name: 'Тилек Бекмуратов',
      email: 'tilek@example.com',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Tilek',
    },
    submittedAt: '2024-10-25T16:00:00',
    status: 'pending',
    isLate: false,
    attemptNumber: 1,
    files: [
      {
        id: 5,
        name: 'calculator_final.py',
        url: '/submissions/calculator_final.py',
        size: '2.9 KB',
      },
    ],
    score: null,
    feedback: null,
  },
];

// Журнал оценок
export const gradebook = {
  courseId: 1,
  courseName: 'Python для начинающих',
  instructor: 'Эрмек Бакиров',

  assignments: [
    { id: 1, title: 'Калькулятор', maxScore: 100, weight: 1 },
    { id: 2, title: 'Работа со списками', maxScore: 100, weight: 1 },
    { id: 3, title: 'Функции', maxScore: 100, weight: 1.5 },
    { id: 4, title: 'ООП Введение', maxScore: 150, weight: 2 },
    { id: 5, title: 'Финальный проект', maxScore: 200, weight: 3 },
  ],

  students: [
    {
      id: 1,
      name: 'Нурбек Исаков',
      email: 'nurbek@example.com',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Nurbek',
      grades: [
        { assignmentId: 1, score: 88, submittedAt: '2024-10-24', isLate: false },
        { assignmentId: 2, score: 92, submittedAt: '2024-10-15', isLate: false },
        { assignmentId: 3, score: 85, submittedAt: '2024-10-08', isLate: false },
        { assignmentId: 4, score: null, submittedAt: null, isLate: false },
        { assignmentId: 5, score: null, submittedAt: null, isLate: false },
      ],
      average: 88.3,
      completionRate: 60,
    },
    {
      id: 2,
      name: 'Айжан Абдыкадырова',
      email: 'aizhan@example.com',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aizhan',
      grades: [
        { assignmentId: 1, score: 92, submittedAt: '2024-10-23', isLate: false },
        { assignmentId: 2, score: 95, submittedAt: '2024-10-14', isLate: false },
        { assignmentId: 3, score: 98, submittedAt: '2024-10-07', isLate: false },
        { assignmentId: 4, score: 145, submittedAt: '2024-10-20', isLate: false },
        { assignmentId: 5, score: null, submittedAt: null, isLate: false },
      ],
      average: 95.5,
      completionRate: 80,
    },
    {
      id: 3,
      name: 'Азамат Жумабеков',
      email: 'azamat@example.com',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Azamat',
      grades: [
        { assignmentId: 1, score: 75, submittedAt: '2024-10-26', isLate: true },
        { assignmentId: 2, score: 68, submittedAt: '2024-10-16', isLate: true },
        { assignmentId: 3, score: 72, submittedAt: '2024-10-09', isLate: false },
        { assignmentId: 4, score: null, submittedAt: null, isLate: false },
        { assignmentId: 5, score: null, submittedAt: null, isLate: false },
      ],
      average: 71.7,
      completionRate: 60,
    },
    {
      id: 4,
      name: 'Айгуль Омурова',
      email: 'aigul@example.com',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Aigul',
      grades: [
        { assignmentId: 1, score: 78, submittedAt: '2024-10-22', isLate: false },
        { assignmentId: 2, score: 88, submittedAt: '2024-10-13', isLate: false },
        { assignmentId: 3, score: 82, submittedAt: '2024-10-06', isLate: false },
        { assignmentId: 4, score: 120, submittedAt: '2024-10-19', isLate: false },
        { assignmentId: 5, score: null, submittedAt: null, isLate: false },
      ],
      average: 84.0,
      completionRate: 80,
    },
    {
      id: 5,
      name: 'Тилек Бекмуратов',
      email: 'tilek@example.com',
      avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Tilek',
      grades: [
        { assignmentId: 1, score: null, submittedAt: '2024-10-25', isLate: false },
        { assignmentId: 2, score: 90, submittedAt: '2024-10-14', isLate: false },
        { assignmentId: 3, score: 87, submittedAt: '2024-10-07', isLate: false },
        { assignmentId: 4, score: 135, submittedAt: '2024-10-21', isLate: false },
        { assignmentId: 5, score: null, submittedAt: null, isLate: false },
      ],
      average: 89.1,
      completionRate: 60,
    },
  ],

  stats: {
    avgCourseGrade: 85.7,
    completionRate: 68,
    totalAssignments: 5,
    completedAssignments: 17,
    pendingGrading: 8,
  },
};
