// Моковые данные для модуля тестирования

export const quizzes = [
  {
    id: 1,
    title: 'Основы Python: Переменные и типы данных',
    courseId: 1,
    courseName: 'Python для начинающих',
    description: 'Проверьте свои знания по переменным и типам данных в Python',
    duration: 30, // минуты
    questionsCount: 15,
    passingScore: 70,
    attempts: 3,
    availableFrom: '2025-10-01T00:00:00',
    availableTo: '2025-10-30T23:59:59',
    status: 'available', // available, in_progress, completed, locked
    bestScore: null,
    attemptsUsed: 0,
    type: 'graded', // graded, practice
  },
  {
    id: 2,
    title: 'Тест: Функции в Python',
    courseId: 1,
    courseName: 'Python для начинающих',
    description: 'Проверьте знания о функциях, параметрах и возвращаемых значениях',
    duration: 45,
    questionsCount: 20,
    passingScore: 75,
    attempts: 2,
    availableFrom: '2025-10-15T00:00:00',
    availableTo: '2025-11-15T23:59:59',
    status: 'completed',
    bestScore: 85,
    attemptsUsed: 2,
    type: 'graded',
  },
  {
    id: 3,
    title: 'Практика: React Hooks',
    courseId: 2,
    courseName: 'Веб-разработка: React и JavaScript',
    description: 'Тестирование знаний useState, useEffect и других хуков',
    duration: 60,
    questionsCount: 25,
    passingScore: 80,
    attempts: 3,
    availableFrom: '2025-10-05T00:00:00',
    availableTo: '2025-10-25T23:59:59',
    status: 'in_progress',
    bestScore: null,
    attemptsUsed: 1,
    type: 'graded',
  },
];

export const quizDetail = {
  id: 1,
  title: 'Основы Python: Переменные и типы данных',
  courseId: 1,
  courseName: 'Python для начинающих',
  description: 'Проверьте свои знания по переменным и типам данных в Python',
  instructions: `
Внимательно прочитайте каждый вопрос перед ответом.
У вас есть 30 минут на прохождение теста.
После начала теста его нельзя приостановить.
Для прохождения необходимо набрать минимум 70%.
У вас есть 3 попытки.`,
  duration: 30,
  questionsCount: 15,
  passingScore: 70,
  maxScore: 100,
  attempts: 3,
  attemptsUsed: 0,
  availableFrom: '2025-10-01T00:00:00',
  availableTo: '2025-10-30T23:59:59',
  timeLimit: 30, // минуты
  shuffleQuestions: true,
  shuffleAnswers: true,
  showResults: 'after_completion', // immediately, after_completion, after_due_date
  allowReview: true,
  type: 'graded',
  questions: [
    {
      id: 1,
      type: 'single_choice',
      question: 'Какой тип данных используется для хранения целых чисел в Python?',
      points: 5,
      options: [
        { id: 'a', text: 'int', correct: true },
        { id: 'b', text: 'float', correct: false },
        { id: 'c', text: 'string', correct: false },
        { id: 'd', text: 'boolean', correct: false },
      ],
    },
    {
      id: 2,
      type: 'multiple_choice',
      question: 'Какие из следующих являются изменяемыми типами данных? (Выберите все подходящие)',
      points: 10,
      options: [
        { id: 'a', text: 'list', correct: true },
        { id: 'b', text: 'tuple', correct: false },
        { id: 'c', text: 'dict', correct: true },
        { id: 'd', text: 'string', correct: false },
      ],
    },
    {
      id: 3,
      type: 'true_false',
      question: 'В Python переменные должны быть объявлены с указанием типа данных',
      points: 5,
      correctAnswer: false,
    },
    {
      id: 4,
      type: 'text_input',
      question: 'Какая функция используется для определения типа переменной в Python?',
      points: 5,
      correctAnswer: 'type',
      caseSensitive: false,
    },
  ],
};

// Активная попытка прохождения теста
export const activeQuizAttempt = {
  attemptId: 123,
  quizId: 1,
  startedAt: '2025-10-02T14:30:00',
  timeRemaining: 1200, // секунды
  questions: [
    {
      id: 1,
      type: 'single_choice',
      question: 'Какой тип данных используется для хранения целых чисел в Python?',
      points: 5,
      options: [
        { id: 'a', text: 'int' },
        { id: 'b', text: 'float' },
        { id: 'c', text: 'string' },
        { id: 'd', text: 'boolean' },
      ],
      userAnswer: null,
    },
    {
      id: 2,
      type: 'multiple_choice',
      question: 'Какие из следующих являются изменяемыми типами данных?',
      points: 10,
      options: [
        { id: 'a', text: 'list' },
        { id: 'b', text: 'tuple' },
        { id: 'c', text: 'dict' },
        { id: 'd', text: 'string' },
      ],
      userAnswer: [],
    },
    {
      id: 3,
      type: 'true_false',
      question: 'В Python переменные должны быть объявлены с указанием типа данных',
      points: 5,
      userAnswer: null,
    },
    {
      id: 4,
      type: 'text_input',
      question: 'Какая функция используется для определения типа переменной в Python?',
      points: 5,
      userAnswer: '',
    },
  ],
};

// Результаты теста
export const quizResult = {
  attemptId: 122,
  quizId: 2,
  quizTitle: 'Тест: Функции в Python',
  studentName: 'Иван Петров',
  score: 85,
  maxScore: 100,
  percentage: 85,
  passed: true,
  passingScore: 75,
  completedAt: '2025-10-02T15:45:00',
  timeSpent: 38, // минуты
  correctAnswers: 17,
  totalQuestions: 20,
  questions: [
    {
      id: 1,
      question: 'Что возвращает функция по умолчанию, если нет оператора return?',
      type: 'single_choice',
      points: 5,
      userAnswer: 'a',
      correctAnswer: 'a',
      isCorrect: true,
      options: [
        { id: 'a', text: 'None', correct: true },
        { id: 'b', text: '0', correct: false },
        { id: 'c', text: 'False', correct: false },
        { id: 'd', text: 'Ошибка', correct: false },
      ],
    },
    {
      id: 2,
      question: 'Можно ли в Python определить функцию внутри другой функции?',
      type: 'true_false',
      points: 5,
      userAnswer: true,
      correctAnswer: true,
      isCorrect: true,
    },
    {
      id: 3,
      question: 'Какие типы аргументов существуют в Python?',
      type: 'multiple_choice',
      points: 10,
      userAnswer: ['a', 'b'],
      correctAnswer: ['a', 'b', 'c'],
      isCorrect: false,
      options: [
        { id: 'a', text: 'Позиционные', correct: true },
        { id: 'b', text: 'Именованные', correct: true },
        { id: 'c', text: 'По умолчанию', correct: true },
        { id: 'd', text: 'Глобальные', correct: false },
      ],
      explanation: 'В Python существуют позиционные, именованные аргументы и аргументы по умолчанию.',
    },
  ],
};

// Статистика по тестам для преподавателя
export const quizStats = {
  quizId: 1,
  quizTitle: 'Основы Python: Переменные и типы данных',
  totalStudents: 234,
  completedCount: 198,
  averageScore: 78.5,
  passingRate: 84, // процент прошедших
  averageTime: 22, // минуты
  attempts: [
    {
      studentId: 1,
      studentName: 'Иван Петров',
      studentAvatar: 'https://i.pravatar.cc/150?img=33',
      attemptNumber: 1,
      score: 90,
      percentage: 90,
      passed: true,
      completedAt: '2025-10-02T10:30:00',
      timeSpent: 25,
    },
    {
      studentId: 2,
      studentName: 'Мария Соколова',
      studentAvatar: 'https://i.pravatar.cc/150?img=45',
      attemptNumber: 2,
      score: 85,
      percentage: 85,
      passed: true,
      completedAt: '2025-10-02T14:15:00',
      timeSpent: 28,
    },
    {
      studentId: 3,
      studentName: 'Алексей Волков',
      studentAvatar: 'https://i.pravatar.cc/150?img=12',
      attemptNumber: 1,
      score: 65,
      percentage: 65,
      passed: false,
      completedAt: '2025-10-02T16:20:00',
      timeSpent: 30,
    },
  ],
  questionStats: [
    {
      questionId: 1,
      question: 'Какой тип данных используется для хранения целых чисел в Python?',
      correctRate: 92, // процент правильных ответов
      averageTime: 45, // секунды
    },
    {
      questionId: 2,
      question: 'Какие из следующих являются изменяемыми типами данных?',
      correctRate: 68,
      averageTime: 90,
    },
  ],
};

// Банк вопросов
export const questionBank = [
  {
    id: 1,
    category: 'Python Basics',
    subcategory: 'Типы данных',
    type: 'single_choice',
    difficulty: 'easy', // easy, medium, hard
    question: 'Какой тип данных используется для хранения целых чисел в Python?',
    points: 5,
    options: [
      { id: 'a', text: 'int', correct: true },
      { id: 'b', text: 'float', correct: false },
      { id: 'c', text: 'string', correct: false },
      { id: 'd', text: 'boolean', correct: false },
    ],
    explanation: 'int (integer) используется для целых чисел в Python',
    tags: ['типы данных', 'основы', 'int'],
    usageCount: 15,
    createdAt: '2025-09-15',
    createdBy: 'Преподаватель Смирнова',
  },
  {
    id: 2,
    category: 'Python Basics',
    subcategory: 'Типы данных',
    type: 'multiple_choice',
    difficulty: 'medium',
    question: 'Какие из следующих являются изменяемыми типами данных?',
    points: 10,
    options: [
      { id: 'a', text: 'list', correct: true },
      { id: 'b', text: 'tuple', correct: false },
      { id: 'c', text: 'dict', correct: true },
      { id: 'd', text: 'string', correct: false },
    ],
    explanation: 'List и dict являются изменяемыми (mutable), tuple и string - неизменяемыми (immutable)',
    tags: ['типы данных', 'mutable', 'immutable'],
    usageCount: 12,
    createdAt: '2025-09-16',
    createdBy: 'Преподаватель Смирнова',
  },
];
