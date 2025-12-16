// Mock API - использует локальные данные вместо бэкенда

import { courses, assignments, studentStats } from '../data/mockData';
import { organizations, getOrganizationById } from '../data/organizationMockData';
import { teacherCourses, teacherStats, pendingSubmissions } from '../data/teacherMockData';
import { institutionStats, popularCourses, recentUsers } from '../data/adminMockData';
import { assignments as detailedAssignments, submissions, gradebook } from '../data/assignmentsMockData';
import { quizzes, quizDetail, quizResult } from '../data/quizMockData';
import { courseDetail, allCourses } from '../data/courseDetailMockData';
import {
  loginUser,
  registerUser,
  getCurrentUser,
  logoutUser,
  updateUserProfile,
  changePassword,
  getAllUsers,
} from '../utils/mockAuth';

// Имитация задержки сети
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Auth API
export const authAPI = {
  login: async (email, password) => {
    await delay();
    const result = loginUser(email, password);
    if (!result.success) {
      throw new Error(result.error);
    }
    return {
      user: result.user,
      tokens: { access: 'mock-token-' + Date.now() }
    };
  },

  register: async (data) => {
    await delay();
    const result = registerUser(data);
    if (!result.success) {
      throw new Error(result.error);
    }
    return {
      user: result.user,
      tokens: { access: 'mock-token-' + Date.now() }
    };
  },

  logout: async () => {
    await delay(100);
    logoutUser();
    return { success: true };
  },

  getMe: async () => {
    await delay(100);
    const user = getCurrentUser();
    if (!user) {
      throw new Error('Не авторизован');
    }
    return user;
  },

  updateProfile: async (data) => {
    await delay();
    const user = getCurrentUser();
    if (!user) {
      throw new Error('Не авторизован');
    }
    const result = updateUserProfile(user.id, data);
    if (!result.success) {
      throw new Error(result.error);
    }
    return result.user;
  },

  changePassword: async (oldPassword, newPassword) => {
    await delay();
    const user = getCurrentUser();
    if (!user) {
      throw new Error('Не авторизован');
    }
    const result = changePassword(user.id, oldPassword, newPassword);
    if (!result.success) {
      throw new Error(result.error);
    }
    return { success: true };
  },
};

// Organizations API
export const organizationsAPI = {
  getAll: async () => {
    await delay();
    return organizations;
  },

  getById: async (id) => {
    await delay();
    const org = getOrganizationById(parseInt(id));
    if (!org) {
      throw new Error('Организация не найдена');
    }
    return org;
  },

  create: async (data) => {
    await delay();
    const newOrg = {
      id: organizations.length + 1,
      ...data,
      stats: { students: 0, teachers: 0, courses: 0, completionRate: 0 },
      rating: 0,
      createdAt: new Date().toISOString(),
      status: 'active',
    };
    organizations.push(newOrg);
    return newOrg;
  },

  update: async (id, data) => {
    await delay();
    const index = organizations.findIndex(o => o.id === parseInt(id));
    if (index === -1) {
      throw new Error('Организация не найдена');
    }
    organizations[index] = { ...organizations[index], ...data };
    return organizations[index];
  },

  delete: async (id) => {
    await delay();
    const index = organizations.findIndex(o => o.id === parseInt(id));
    if (index === -1) {
      throw new Error('Организация не найдена');
    }
    organizations.splice(index, 1);
    return { success: true };
  },

  getTeachers: async (id) => {
    await delay();
    // Моковые преподаватели организации
    return [
      { id: 1, name: 'Эрмек Бакиров', email: 'ermek@example.com', courses: 3 },
      { id: 2, name: 'Гульнара Сыдыкова', email: 'gulnara@example.com', courses: 2 },
    ];
  },

  getStudents: async (id) => {
    await delay();
    // Моковые студенты организации
    return [
      { id: 1, name: 'Нурбек Исаков', email: 'nurbek@example.com', progress: 65 },
      { id: 2, name: 'Айжан Абдыкадырова', email: 'aizhan@example.com', progress: 80 },
    ];
  },

  getCourses: async (id) => {
    await delay();
    return courses.filter(c => c.organizationId === parseInt(id));
  },
};

// Courses API
export const coursesAPI = {
  getAll: async () => {
    await delay();
    return allCourses;
  },

  getById: async (id) => {
    await delay();
    const course = allCourses.find(c => c.id === parseInt(id));
    if (!course) {
      throw new Error('Курс не найден');
    }
    // Возвращаем детальную информацию
    if (parseInt(id) === 1) {
      return courseDetail;
    }
    return { ...course, sections: courseDetail.sections };
  },

  getMyCourses: async () => {
    await delay();
    const user = getCurrentUser();
    // Возвращаем курсы с прогрессом для студента
    return courses.slice(0, 3).map(c => ({
      course: c,
      progress: c.progress || Math.floor(Math.random() * 100),
    }));
  },

  create: async (data) => {
    await delay();
    const newCourse = {
      id: allCourses.length + 1,
      ...data,
      rating: 0,
      students: 0,
      createdAt: new Date().toISOString(),
    };
    allCourses.push(newCourse);
    return newCourse;
  },

  update: async (id, data) => {
    await delay();
    const index = allCourses.findIndex(c => c.id === parseInt(id));
    if (index === -1) {
      throw new Error('Курс не найден');
    }
    allCourses[index] = { ...allCourses[index], ...data };
    return allCourses[index];
  },

  delete: async (id) => {
    await delay();
    const index = allCourses.findIndex(c => c.id === parseInt(id));
    if (index === -1) {
      throw new Error('Курс не найден');
    }
    allCourses.splice(index, 1);
    return { success: true };
  },

  enroll: async (id) => {
    await delay();
    return { success: true, message: 'Вы записаны на курс' };
  },

  unenroll: async (id) => {
    await delay();
    return { success: true, message: 'Вы отписались от курса' };
  },

  addLesson: async (courseId, data) => {
    await delay();
    return { id: Date.now(), ...data };
  },

  completeLesson: async (lessonId, courseId) => {
    await delay();
    return { success: true };
  },
};

// Assignments API
export const assignmentsAPI = {
  getAll: async () => {
    await delay();
    return detailedAssignments;
  },

  getById: async (id) => {
    await delay();
    const assignment = detailedAssignments.find(a => a.id === parseInt(id));
    if (!assignment) {
      throw new Error('Задание не найдено');
    }
    return assignment;
  },

  create: async (data) => {
    await delay();
    const newAssignment = {
      id: detailedAssignments.length + 1,
      ...data,
      status: 'active',
      submissionsCount: 0,
      gradedCount: 0,
      createdAt: new Date().toISOString(),
    };
    detailedAssignments.push(newAssignment);
    return newAssignment;
  },

  update: async (id, data) => {
    await delay();
    const index = detailedAssignments.findIndex(a => a.id === parseInt(id));
    if (index === -1) {
      throw new Error('Задание не найдено');
    }
    detailedAssignments[index] = { ...detailedAssignments[index], ...data };
    return detailedAssignments[index];
  },

  delete: async (id) => {
    await delay();
    return { success: true };
  },

  submit: async (id, data) => {
    await delay();
    return { success: true, message: 'Задание отправлено' };
  },

  getSubmissions: async (id) => {
    await delay();
    return submissions.filter(s => s.assignmentId === parseInt(id));
  },

  gradeSubmission: async (submissionId, data) => {
    await delay();
    const submission = submissions.find(s => s.id === parseInt(submissionId));
    if (submission) {
      submission.score = data.score;
      submission.feedback = data.feedback;
      submission.status = 'graded';
      submission.gradedAt = new Date().toISOString();
    }
    return { success: true };
  },

  getMySubmissions: async () => {
    await delay();
    return submissions.slice(0, 3);
  },

  getGrades: async () => {
    await delay();
    return [
      { courseId: 1, courseName: 'Python для начинающих', averageScore: 85 },
      { courseId: 2, courseName: 'JavaScript', averageScore: 90 },
    ];
  },
};

// Quizzes API
export const quizzesAPI = {
  getAll: async () => {
    await delay();
    return quizzes;
  },

  getById: async (id) => {
    await delay();
    const quiz = quizzes.find(q => q.id === parseInt(id));
    if (!quiz) {
      throw new Error('Тест не найден');
    }
    if (parseInt(id) === 1) {
      return quizDetail;
    }
    return quiz;
  },

  create: async (data) => {
    await delay();
    const newQuiz = {
      id: quizzes.length + 1,
      ...data,
      status: 'available',
      attemptsUsed: 0,
    };
    quizzes.push(newQuiz);
    return newQuiz;
  },

  update: async (id, data) => {
    await delay();
    const index = quizzes.findIndex(q => q.id === parseInt(id));
    if (index === -1) {
      throw new Error('Тест не найден');
    }
    quizzes[index] = { ...quizzes[index], ...data };
    return quizzes[index];
  },

  delete: async (id) => {
    await delay();
    return { success: true };
  },

  start: async (id) => {
    await delay();
    return {
      attemptId: Date.now(),
      questions: quizDetail.questions.map(q => ({
        ...q,
        options: q.options?.map(o => ({ id: o.id, text: o.text })), // убираем correct
      })),
      timeRemaining: quizDetail.duration * 60,
    };
  },

  submit: async (attemptId, answers) => {
    await delay();
    return {
      score: 85,
      maxScore: 100,
      passed: true,
    };
  },

  getResult: async (attemptId) => {
    await delay();
    return quizResult;
  },

  getMyAttempts: async () => {
    await delay();
    return [
      { id: 1, quizId: 2, score: 85, completedAt: '2025-10-02T15:45:00' },
    ];
  },
};

// Users API
export const usersAPI = {
  getAll: async () => {
    await delay();
    return getAllUsers().map(u => ({ ...u, password: undefined }));
  },

  getById: async (id) => {
    await delay();
    const users = getAllUsers();
    const user = users.find(u => u.id === parseInt(id));
    if (!user) {
      throw new Error('Пользователь не найден');
    }
    return { ...user, password: undefined };
  },

  update: async (id, data) => {
    await delay();
    const result = updateUserProfile(parseInt(id), data);
    if (!result.success) {
      throw new Error(result.error);
    }
    return { ...result.user, password: undefined };
  },

  delete: async (id) => {
    await delay();
    return { success: true };
  },
};

export default {
  auth: authAPI,
  organizations: organizationsAPI,
  courses: coursesAPI,
  assignments: assignmentsAPI,
  quizzes: quizzesAPI,
  users: usersAPI,
};
