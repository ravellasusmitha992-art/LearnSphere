
import { useEffect, useState } from 'react';
import {
  BookOpen,
  Users,
  GraduationCap,
  ClipboardCheck,
  ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import api from '../api';
import { useAuth } from '../AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  const [data, setData] = useState({});
  const [courses, setCourses] = useState([]);
  const [error,setError]=useState('');

  useEffect(() => {
    api.get('/dashboard').then((r) => setData(r.data)).catch(()=>setError('Unable to load dashboard metrics.'));
    api.get('/courses').then((r) => setCourses(r.data.filter(c=>c.published).slice(0, 4))).catch(()=>setError('Unable to load courses.'));
  }, []);

  const stats =
    user.role === 'ADMIN'
      ? [
          ['Total courses', data.totalCourses || 0, BookOpen],
          ['Platform users', data.totalUsers || 0, Users],
          ['Enrolments', data.platformEnrollments || 0, GraduationCap],
          ['Active catalogue', data.publishedCourses || 0, ClipboardCheck],
        ]
      : user.role === 'INSTRUCTOR'
        ? [
            ['My courses', data.myCourses || 0, BookOpen],
            ['Total learners', data.totalEnrollments || 0, Users],
            ['Published catalogue', data.publishedCourses || 0, GraduationCap],
            ['Course catalogue', data.totalCourses || 0, ClipboardCheck],
          ]
        : [
            ['My courses', data.myEnrollments || 0, BookOpen],
            ['Available courses', data.publishedCourses || 0, GraduationCap],
            ['Lessons completed', data.lessonsCompleted || 0, ClipboardCheck],
            ['Courses completed', data.completedCourses || 0, Users],
          ];

  return (
    <main className="content">
      <div className="welcome-row">
        <div>
          <p className="kicker">{new Date().toLocaleDateString(undefined,{weekday:"long",year:"numeric",month:"long",day:"numeric"})}</p>
          <h1>Welcome, {user.fullName.split(' ')[0]}</h1>
          <p className="muted">
            Monitor your progress and discover new learning opportunities.
          </p>
        </div>

        <Link className="primary" to="/courses">
          Find courses <ArrowUpRight size={16} />
        </Link>
      </div>

      {error&&<p className="error">{error}</p>}
      <div className="stat-grid">
        {stats.map(([label, value, Icon], i) => (
          <div className="stat-card" key={label}>
            <div className="stat-icon">
              <Icon size={19} />
            </div>
            <p>{label}</p>
            <strong>{value}</strong>
            <small>
              {i === 0
                ? 'Your progress at a glance'
                : 'Live from your learning space'}
            </small>
          </div>
        ))}
      </div>

      <div className="section-title">
        <div>
          <p className="kicker">EXPLORE COURSES</p>
          <h2>Featured Courses</h2>
        </div>

        <Link to="/courses" className="text-link">
          Browse course catalogue <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="course-grid">
        {courses.map((c) => (
          <article className="course-card" key={c.id}>
            <div className="course-cover">
              <BookOpen size={30} />
              <span>Category: {c.category}</span>
            </div>

            <div className="course-body">
              <span className="level">Level: {c.level}</span>
              <h3>Course: {c.title}</h3>
              <p>Instructor: {c.instructor}</p>

              <div className="course-meta">
                <span>{c.durationHours || '—'} total learning hours</span>
                <span>{c.enrolledCount} enrolled learners</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
