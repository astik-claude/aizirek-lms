// Mock база данных через localStorage

const USERS_KEY = 'aizirek_users';
const CURRENT_USER_KEY = 'aizirek_current_user';
const USERS_VERSION = '2'; // Увеличить при изменении данных пользователей

// Инициализация mock пользователей
const initializeUsers = () => {
  const version = localStorage.getItem('aizirek_users_version');
  const users = localStorage.getItem(USERS_KEY);

  // Сброс при изменении версии или если данных нет
  if (!users || version !== USERS_VERSION) {
    localStorage.removeItem(USERS_KEY);
    localStorage.setItem('aizirek_users_version', USERS_VERSION);
    const defaultUsers = [
      {
        id: 1,
        email: 'student@aizirek.com',
        password: 'student123',
        name: 'Айгерим Токтомушева',
        role: 'student',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Student',
        organizationId: null, // студенты могут учиться в нескольких организациях
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        email: 'teacher@aizirek.com',
        password: 'teacher123',
        name: 'Бакыт Мамытов',
        role: 'teacher',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Teacher',
        organizationId: null, // обычный преподаватель без организации
        createdAt: new Date().toISOString(),
      },
      {
        id: 3,
        email: 'admin@aizirek.com',
        password: 'admin123',
        name: 'Администратор',
        role: 'admin',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Admin',
        organizationId: null, // главный админ
        createdAt: new Date().toISOString(),
      },
      // Администраторы организаций
      {
        id: 101,
        email: 'admin.kgtu@aizirek.com',
        password: 'orgadmin123',
        name: 'Нурлан Асанов',
        role: 'org_admin',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=NurlanAsanov',
        organizationId: 1, // КГТУ
        createdAt: new Date().toISOString(),
      },
      {
        id: 102,
        email: 'admin.mui@aizirek.com',
        password: 'orgadmin123',
        name: 'Эльмира Токтогулова',
        role: 'org_admin',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=ElmiraToktogu',
        organizationId: 2, // МУИ
        createdAt: new Date().toISOString(),
      },
      {
        id: 103,
        email: 'admin.aid@aizirek.com',
        password: 'orgadmin123',
        name: 'Тимур Жумабаев',
        role: 'org_admin',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=TimurZhumabaev',
        organizationId: 3, // АИД
        createdAt: new Date().toISOString(),
      },
      {
        id: 104,
        email: 'admin.cbo@aizirek.com',
        password: 'orgadmin123',
        name: 'Айжан Касымова',
        role: 'org_admin',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=AizhanKasymova',
        organizationId: 4, // ЦБО
        createdAt: new Date().toISOString(),
      },
      {
        id: 105,
        email: 'admin.opi@aizirek.com',
        password: 'orgadmin123',
        name: 'Болот Исаков',
        role: 'org_admin',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=BolotIsakov',
        organizationId: 5, // ОПИ
        createdAt: new Date().toISOString(),
      },
      {
        id: 106,
        email: 'admin.iyk@aizirek.com',
        password: 'orgadmin123',
        name: 'Гульнара Абдылдаева',
        role: 'org_admin',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=GulnaraAbdyldaeva',
        organizationId: 6, // ИЯК
        createdAt: new Date().toISOString(),
      },
      {
        id: 107,
        email: 'admin.mam@aizirek.com',
        password: 'orgadmin123',
        name: 'Эркин Бекмуратов',
        role: 'org_admin',
        avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=ErkinBekmuratov',
        organizationId: 7, // МАМ
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  }
};

// Получить всех пользователей
export const getAllUsers = () => {
  initializeUsers();
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

// Найти пользователя по email
export const findUserByEmail = (email) => {
  const users = getAllUsers();
  return users.find((user) => user.email === email);
};

// Регистрация нового пользователя
export const registerUser = (userData) => {
  const users = getAllUsers();

  // Проверка на существующий email
  if (findUserByEmail(userData.email)) {
    return { success: false, error: 'Пользователь с таким email уже существует' };
  }

  // Создание нового пользователя
  const newUser = {
    id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    ...userData,
    avatar: `https://api.dicebear.com/7.x/shapes/svg?seed=${userData.name || 'User' + Date.now()}`,
    organizationId: userData.organizationId || null,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { success: true, user: newUser };
};

// Вход в систему
export const loginUser = (email, password) => {
  const user = findUserByEmail(email);

  if (!user) {
    return { success: false, error: 'Пользователь не найден' };
  }

  if (user.password !== password) {
    return { success: false, error: 'Неверный пароль' };
  }

  // Сохранить текущего пользователя
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

  return { success: true, user };
};

// Выход из системы
export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

// Получить текущего пользователя
export const getCurrentUser = () => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

// Обновить профиль пользователя
export const updateUserProfile = (userId, updates) => {
  const users = getAllUsers();
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return { success: false, error: 'Пользователь не найден' };
  }

  // Обновить данные
  users[userIndex] = { ...users[userIndex], ...updates };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  // Если это текущий пользователь, обновить и его
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(users[userIndex]));
  }

  return { success: true, user: users[userIndex] };
};

// Удалить пользователя (только для админа)
export const deleteUser = (userId) => {
  const users = getAllUsers();
  const filteredUsers = users.filter((u) => u.id !== userId);
  localStorage.setItem(USERS_KEY, JSON.stringify(filteredUsers));
  return { success: true };
};

// Изменить пароль
export const changePassword = (userId, oldPassword, newPassword) => {
  const users = getAllUsers();
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return { success: false, error: 'Пользователь не найден' };
  }

  if (user.password !== oldPassword) {
    return { success: false, error: 'Неверный текущий пароль' };
  }

  return updateUserProfile(userId, { password: newPassword });
};

// Получить статистику пользователей (для админа)
export const getUserStats = () => {
  const users = getAllUsers();
  return {
    total: users.length,
    students: users.filter((u) => u.role === 'student').length,
    teachers: users.filter((u) => u.role === 'teacher').length,
    admins: users.filter((u) => u.role === 'admin').length,
    org_admins: users.filter((u) => u.role === 'org_admin').length,
  };
};
