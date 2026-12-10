
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate,
} from 'react-router-dom';

import {
  BookOpen,
  LayoutDashboard,
  GraduationCap,
  Users,
  ClipboardList,
  LogOut,
  Search,
  Bell,
  UserRound,
} from 'lucide-react';

import { useAuth } from './AuthContext';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import MyLearning from './pages/MyLearning';
import Manage from './pages/Manage';
import Auth from './pages/Auth';
import UsersPage from './pages/UsersPage';
import Profile from './pages/Profile';
import StudyNotes from './pages/StudyNotes';
import StudyGoals from './pages/StudyGoals';
import StudySessions from './pages/StudySessions';
import Flashcards from './pages/Flashcards';
import CourseReviews from './pages/CourseReviews';
import StudyPlanner from './pages/StudyPlanner';
import Resources from './pages/Resources';
import StudyAnalytics from './pages/StudyAnalytics';
import RevisionPractice from './pages/RevisionPractice';
import Journal from './pages/Journal';
import ExamReminders from './pages/ExamReminders';
import Milestones from './pages/Milestones';

function Guard({ children }) {
  const { user } = useAuth();

  return user ? children : <Navigate to="/login" />;
}

function Shell() {
  const { user, logout, updateProfile } = useAuth();
  const nav = useNavigate();

  const links = [
    ['/', 'Dashboard', LayoutDashboard],
    ['/courses', 'Course catalogue', BookOpen],
    ['/profile','My profile',UserRound],
    ['/reviews','Course reviews',BookOpen],
    ...(user.role==='STUDENT'?[['/journal','Learning journal',ClipboardList],['/exams','Exam planner',ClipboardList],['/milestones','Study milestones',GraduationCap]]:[]),
    ...(user.role==='STUDENT'?[['/planner','Study planner',ClipboardList],['/resources','Resources',BookOpen],['/analytics','Study analytics',LayoutDashboard],['/practice','Revision practice',GraduationCap]]:[]),
    ...(user.role==='STUDENT'?[['/sessions','Study sessions',ClipboardList],['/flashcards','Flashcards',BookOpen]]:[]),
    ...(user.role==='STUDENT'?[['/notes','Study notes',ClipboardList],['/goals','Study goals',ClipboardList]]:[]),
    ...(user.role === 'STUDENT' ? [['/learning', 'My learning', GraduationCap]] : []),
    ...(user.role !== 'STUDENT'
      ? [['/manage', 'Manage courses', ClipboardList]]
      : []),
    ...(user.role === 'ADMIN'
      ? [['/users', 'Users', Users]]
      : []),
  ];

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <GraduationCap size={22} />
          </span>
          <span>
            Learn<span className="brand-accent">Sphere</span>
          </span>
        </div>

        <div className="side-label">WORKSPACE</div>

        <nav className="side-nav">
          {links.map(([to, label, Icon]) => (
            <NavLink
              end={to === '/'}
              to={to}
              key={to}
              className={({ isActive }) =>
                isActive ? 'side-link active' : 'side-link'
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="side-bottom">
          <div className="side-label">ACCOUNT</div>

          <button
            className="side-link"
            onClick={() => {
              logout();
              nav('/login');
            }}
          >
            <LogOut size={18} />
            Sign out
          </button>

          <div className="profile-mini">
            <div className="avatar">
              {user.fullName?.[0]?.toUpperCase()}
            </div>
            <div>
              <strong>{user.fullName}</strong>
              <small>{user.role.toLowerCase()}</small>
            </div>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="crumb">
            Learning workspace <span>/</span> Overview
          </div>

          <div className="top-actions">
            <button className="top-search" onClick={()=>nav('/courses')}>
              <Search size={16} />
              <span>Search courses</span>
            </button>

            

            <div className="top-user">
              <UserRound size={17} />
              <span>{user.fullName}</span>
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/planner" element={user.role==='STUDENT'?<StudyPlanner/>:<Navigate to="/" replace/>}/>
          <Route path="/resources" element={user.role==='STUDENT'?<Resources/>:<Navigate to="/" replace/>}/>
          <Route path="/analytics" element={user.role==='STUDENT'?<StudyAnalytics/>:<Navigate to="/" replace/>}/>
          <Route path="/practice" element={user.role==='STUDENT'?<RevisionPractice/>:<Navigate to="/" replace/>}/>
          <Route path="/journal" element={user.role==='STUDENT'?<Journal/>:<Navigate to="/" replace/>}/>
          <Route path="/exams" element={user.role==='STUDENT'?<ExamReminders/>:<Navigate to="/" replace/>}/>
          <Route path="/milestones" element={user.role==='STUDENT'?<Milestones/>:<Navigate to="/" replace/>}/>
          <Route path="/reviews" element={<CourseReviews/>}/>
          <Route path="/sessions" element={user.role==='STUDENT'?<StudySessions/>:<Navigate to="/" replace/>}/>
          <Route path="/flashcards" element={user.role==='STUDENT'?<Flashcards/>:<Navigate to="/" replace/>}/>
          <Route path="/profile" element={<Profile onSaved={updateProfile}/>}/>
          <Route path="/goals" element={user.role==='STUDENT'?<StudyGoals/>:<Navigate to="/" replace/>}/>
          <Route path="/notes" element={user.role==='STUDENT'?<StudyNotes/>:<Navigate to="/" replace/>}/>
          <Route path="/learning" element={user.role==='STUDENT'?<MyLearning />:<Navigate to="/" replace/>} />
          <Route path="/manage" element={user.role!=='STUDENT'?<Manage />:<Navigate to="/" replace/>} />
          <Route path="/users" element={user.role==='ADMIN'?<UsersPage />:<Navigate to="/" replace/>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </section>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Auth />} />
      <Route path="/register" element={<Auth register />} />
      <Route
        path="/*"
        element={
          <Guard>
            <Shell />
          </Guard>
        }
      />
    </Routes>
  );
}
