import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Course from './pages/Course';
import CourseDetail from './pages/CourseDetail';
import CreateCourse from './pages/CreateCourse';
import EditCourse from './pages/EditCourse';
import CreateAssignment from './pages/CreateAssignment';
import AssignmentDetail from './pages/AssignmentDetail';
import GradingPage from './pages/GradingPage';
import Gradebook from './pages/Gradebook';
import CreateQuiz from './pages/CreateQuiz';
import QuizDetail from './pages/QuizDetail';
import TakeQuiz from './pages/TakeQuiz';
import QuizResult from './pages/QuizResult';
import CalendarPage from './pages/CalendarPage';
import Forum from './pages/Forum';
import ForumPost from './pages/ForumPost';
import AdminOrganizationsList from './pages/admin/OrganizationsList';
import AdminCourses from './pages/admin/AdminCourses';
import AdminStatistics from './pages/admin/AdminStatistics';
import CreateOrganization from './pages/admin/CreateOrganization';
import EditOrganization from './pages/admin/EditOrganization';
import AdminOrganizationDetail from './pages/admin/OrganizationDetail';
import OrgAdminDashboard from './pages/orgadmin/OrgAdminDashboard';
import OrgAdminTeachers from './pages/orgadmin/OrgAdminTeachers';
import OrgAdminCourses from './pages/orgadmin/OrgAdminCourses';
import OrgAdminSettings from './pages/orgadmin/OrgAdminSettings';
import OrgAdminStudents from './pages/orgadmin/OrgAdminStudents';
import OrgAdminStatistics from './pages/orgadmin/OrgAdminStatistics';
import PublicOrganizationsList from './pages/OrganizationsList';
import PublicOrganizationDetail from './pages/OrganizationDetail';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <div className="min-h-screen">
            <Routes>
            {/* Публичные маршруты */}
            <Route path="/" element={<><Header /><Landing /></>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/organizations" element={<PublicOrganizationsList />} />
            <Route path="/organizations/:id" element={<PublicOrganizationDetail />} />

            {/* Профиль (доступен всем авторизованным) */}
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

            {/* Защищенные маршруты для студентов */}
            <Route path="/dashboard" element={<ProtectedRoute><><Header /><Dashboard /></></ProtectedRoute>} />
            <Route path="/course/:id" element={<ProtectedRoute><><Header /><Course /></></ProtectedRoute>} />
            <Route path="/courses/:id" element={<ProtectedRoute><CourseDetail /></ProtectedRoute>} />
            <Route path="/assignments/:id" element={<ProtectedRoute><AssignmentDetail /></ProtectedRoute>} />
            <Route path="/grades" element={<ProtectedRoute><Gradebook /></ProtectedRoute>} />
            <Route path="/quiz/:id" element={<ProtectedRoute><QuizDetail /></ProtectedRoute>} />
            <Route path="/quiz/:id/take" element={<ProtectedRoute><TakeQuiz /></ProtectedRoute>} />
            <Route path="/quiz/:quizId/result/:attemptId" element={<ProtectedRoute><QuizResult /></ProtectedRoute>} />
            <Route path="/calendar" element={<ProtectedRoute><><Header /><CalendarPage /></></ProtectedRoute>} />
            <Route path="/forum" element={<ProtectedRoute><><Header /><Forum /></></ProtectedRoute>} />
            <Route path="/forum/:id" element={<ProtectedRoute><><Header /><ForumPost /></></ProtectedRoute>} />

            {/* Защищенные маршруты для преподавателей */}
            <Route path="/teacher" element={<ProtectedRoute allowedRoles={['teacher', 'admin']}><><Header /><TeacherDashboard /></></ProtectedRoute>} />
            <Route path="/teacher/courses/create" element={<ProtectedRoute allowedRoles={['teacher', 'admin']}><CreateCourse /></ProtectedRoute>} />
            <Route path="/teacher/courses/:id/edit" element={<ProtectedRoute allowedRoles={['teacher', 'admin']}><EditCourse /></ProtectedRoute>} />
            <Route path="/teacher/assignments/create" element={<ProtectedRoute allowedRoles={['teacher', 'admin']}><CreateAssignment /></ProtectedRoute>} />
            <Route path="/teacher/grading/:assignmentId" element={<ProtectedRoute allowedRoles={['teacher', 'admin']}><GradingPage /></ProtectedRoute>} />
            <Route path="/teacher/quiz/create" element={<ProtectedRoute allowedRoles={['teacher', 'admin']}><CreateQuiz /></ProtectedRoute>} />

            {/* Защищенные маршруты для администраторов */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><><Header /><AdminDashboard /></></ProtectedRoute>} />
            <Route path="/admin/organizations" element={<ProtectedRoute allowedRoles={['admin']}><><Header /><AdminOrganizationsList /></></ProtectedRoute>} />
            <Route path="/admin/organizations/create" element={<ProtectedRoute allowedRoles={['admin']}><><Header /><CreateOrganization /></></ProtectedRoute>} />
            <Route path="/admin/organizations/:id" element={<ProtectedRoute allowedRoles={['admin']}><><Header /><AdminOrganizationDetail /></></ProtectedRoute>} />
            <Route path="/admin/organizations/:id/edit" element={<ProtectedRoute allowedRoles={['admin']}><><Header /><EditOrganization /></></ProtectedRoute>} />
            <Route path="/admin/courses" element={<ProtectedRoute allowedRoles={['admin']}><><Header /><AdminCourses /></></ProtectedRoute>} />
            <Route path="/admin/statistics" element={<ProtectedRoute allowedRoles={['admin']}><><Header /><AdminStatistics /></></ProtectedRoute>} />

            {/* Защищенные маршруты для администраторов организаций */}
            <Route path="/org-admin" element={<ProtectedRoute allowedRoles={['org_admin']}><OrgAdminDashboard /></ProtectedRoute>} />
            <Route path="/org-admin/dashboard" element={<ProtectedRoute allowedRoles={['org_admin']}><OrgAdminDashboard /></ProtectedRoute>} />
            <Route path="/org-admin/teachers" element={<ProtectedRoute allowedRoles={['org_admin']}><><Header /><OrgAdminTeachers /></></ProtectedRoute>} />
            <Route path="/org-admin/courses" element={<ProtectedRoute allowedRoles={['org_admin']}><><Header /><OrgAdminCourses /></></ProtectedRoute>} />
            <Route path="/org-admin/students" element={<ProtectedRoute allowedRoles={['org_admin']}><><Header /><OrgAdminStudents /></></ProtectedRoute>} />
            <Route path="/org-admin/statistics" element={<ProtectedRoute allowedRoles={['org_admin']}><><Header /><OrgAdminStatistics /></></ProtectedRoute>} />
            <Route path="/org-admin/settings" element={<ProtectedRoute allowedRoles={['org_admin']}><><Header /><OrgAdminSettings /></></ProtectedRoute>} />
            </Routes>
          </div>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App
