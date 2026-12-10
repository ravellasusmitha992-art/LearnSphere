
import { useEffect, useMemo, useState } from 'react';
import { Search, BookOpen, Clock, Users } from 'lucide-react';

import api from '../api';
import { useAuth } from '../AuthContext';

export default function Courses() {
  const { user } = useAuth();

  const [courses, setCourses] = useState([]);
  const [enrolled, setEnrolled] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const [order, setOrder] = useState('recent');
  const [msg, setMsg] = useState('');

  async function load() {
    const c = await api.get('/courses');
    setCourses(c.data);

    if (user.role === 'STUDENT') {
      const e = await api.get('/enrollments/me');
      setEnrolled(e.data.map((x) => x.courseId));
    }
  }

  useEffect(() => {
    load().catch(()=>setMsg("Unable to load courses."));
  }, []);

  const categories = [
    'All',
    ...new Set(courses.map((c) => c.category)),
  ];

  const shown = useMemo(
    () =>
      courses.filter(
        (c) =>
          (category === 'All' || c.category === category) &&
          (level === 'All' || c.level === level) &&
          (c.title + ' ' + c.description + ' ' + c.instructor)
            .toLowerCase()
            .includes(q.toLowerCase())
      ).sort((a,b)=>order==='popular'?b.enrolledCount-a.enrolledCount:order==='title'?a.title.localeCompare(b.title):0),
    [courses, q, category, level, order]
  );

  async function enroll(id) {
    try {
      await api.post(`/courses/${id}/enroll`);
      setMsg('You are enrolled successfully.');
      load().catch(()=>setMsg("Unable to load courses."));
    } catch (e) {
      setMsg(e.response?.data?.message || 'Unable to enroll.');
    }
  }

  return (
    <main className="content">
      <div className="page-heading">
        <div>
          <p className="kicker">LEARN SOMETHING NEW</p>
          <h1>Explore Course Catalogue</h1>
          <p className="muted">
            Discover courses that help you grow your knowledge and skills.
          </p>
        </div>
      </div>

      <div className="filter-row">
        <div className="search-box">
          <Search size={17} />
          <input
            placeholder="Search by course title, topic, or instructor"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select aria-label="Difficulty" value={level} onChange={e=>setLevel(e.target.value)}>{["All","Beginner","Intermediate","Advanced"].map(x=><option key={x}>{x}</option>)}</select>
        <select aria-label="Sort courses" value={order} onChange={e=>setOrder(e.target.value)}><option value="recent">Recent</option><option value="popular">Most enrolled</option><option value="title">Title A–Z</option></select>
      </div>

      {msg && <p className="notice">{msg}</p>}

      <div className="course-grid">
        {shown.map((c) => (
          <article className="course-card" key={c.id}>
            <div className="course-cover">
              <BookOpen size={30} />
              <span>{c.category}</span>
            </div>

            <div className="course-body">
              <span className="level">{c.level}</span>
              <h3>{c.title}</h3>
              <p>{c.instructor}</p>
              <p className="course-description">{c.description}</p>

              <div className="course-meta">
                <span>
                  <Clock size={14} />
                  {c.durationHours || '—'} hours
                </span>
                <span>
                  <Users size={14} />
                  {c.enrolledCount} learners
                </span>
              </div>

              {user.role === 'STUDENT' && (
                <button
                  className="primary full-btn"
                  disabled={enrolled.includes(c.id)}
                  onClick={() => enroll(c.id)}
                >
                  {enrolled.includes(c.id) ? 'Enrolled' : 'Enroll now'}
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      {!shown.length && (
        <div className="empty">No courses match your search.</div>
      )}
    </main>
  );
}
