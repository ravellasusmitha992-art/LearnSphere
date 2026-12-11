
import { Fragment, useEffect, useMemo, useState } from 'react';
import { Search, X, BookOpen, Clock, Users, Share2, Bookmark } from 'lucide-react';

import api from '../api';
import { useAuth } from '../AuthContext';

function highlightTitle(title, search) {
  if (!search) return title;

  const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return title.split(new RegExp(`(${escapedSearch})`, 'gi')).map((part, index) =>
    index % 2 === 1
      ? <mark className="course-title-match" key={index}>{part}</mark>
      : <Fragment key={index}>{part}</Fragment>
  );
}

export default function Courses() {
  const { user } = useAuth();

  const [courses, setCourses] = useState([]);
  const [enrolled, setEnrolled] = useState([]);
  const [saved,setSaved]=useState([]);
  const [onlySaved,setOnlySaved]=useState(false);
  const [saving,setSaving]=useState(null);
  const [enrolling,setEnrolling]=useState(null);
  async function toggleSaved(id){setSaving(id);try{if(saved.includes(id)){await api.delete(`/bookmarks/${id}`);setSaved(old=>old.filter(x=>x!==id));}else{await api.put(`/bookmarks/${id}`);setSaved(old=>[...old,id]);}}catch(e){setMsg(e.response?.data?.message||'Unable to update saved courses.');}finally{setSaving(null);}}
  const [shareFeedback, setShareFeedback] = useState(null);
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
      const bookmarks=await api.get('/bookmarks');setSaved(bookmarks.data);
    }
  }

  useEffect(() => {
    load().catch(()=>setMsg("Unable to load courses."));
  }, []);

  useEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (targetId.startsWith('course-')) {
      document.getElementById(targetId)?.scrollIntoView({ block: 'center' });
    }
  }, [courses]);

  useEffect(() => {
    if (!shareFeedback) return;
    const timer = setTimeout(() => setShareFeedback(null), 2000);
    return () => clearTimeout(timer);
  }, [shareFeedback]);

  const categories = [
    'All',
    ...new Set(courses.map((c) => c.category)),
  ];

  const shown = useMemo(
    () =>
      courses.filter(
        (c) =>
          (!onlySaved||saved.includes(c.id)) &&
          (category === 'All' || c.category === category) &&
          (level === 'All' || c.level === level) &&
          (c.title + ' ' + c.description + ' ' + c.instructor)
            .toLowerCase()
            .includes(q.toLowerCase())
      ).sort((a,b)=>order==='popular'?b.enrolledCount-a.enrolledCount:order==='title'?a.title.localeCompare(b.title):0),
    [courses, q, category, level, order, onlySaved, saved]
  );

  async function enroll(id) {
    if(enrolling!==null)return;setEnrolling(id);
    try {
      await api.post(`/courses/${id}/enroll`);
      setMsg('You are enrolled successfully.');
      load().catch(()=>setMsg("Unable to load courses."));
    } catch (e) {
      setMsg(e.response?.data?.message || 'Unable to enroll.');
    } finally {setEnrolling(null);}
  }

  async function shareCourse(course) {
    clearShareFeedback();
    const url = `${window.location.origin}/courses#course-${course.id}`;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: course.title, url });
        showShareFeedback(course.id, 'Shared successfully!');
      } catch (error) {
        if (error?.name !== 'AbortError') {
          setMsg('Unable to share course link.');
        }
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      showShareFeedback(course.id, 'Link copied!');
    } catch {
      setMsg('Unable to copy course link.');
    }
  }

  function clearShareFeedback() {
    setShareFeedback(null);
  }

  function showShareFeedback(courseId, message) {
    clearShareFeedback();
    setShareFeedback({ courseId, message });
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
          {q && (
            <button
              type="button"
              className="icon-action"
              aria-label="Clear search"
              onClick={() => setQ('')}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        {(q || category !== 'All') && (
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setQ('');
              setCategory('All');
            }}
          >
            Clear Filters
          </button>
        )}
        <select aria-label="Difficulty" value={level} onChange={e=>setLevel(e.target.value)}>{["All","Beginner","Intermediate","Advanced"].map(x=><option key={x}>{x}</option>)}</select>
        <select aria-label="Sort courses" value={order} onChange={e=>setOrder(e.target.value)}><option value="recent">Recent</option><option value="popular">Most enrolled</option><option value="title">Title A–Z</option></select>
      </div>

      <p className="muted" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'course' : 'courses'} found
      </p>

      {msg && <p className="notice">{msg}</p>}

      {user.role==='STUDENT'&&<button className="secondary" onClick={()=>setOnlySaved(v=>!v)}>{onlySaved?'Show all courses':'Show saved courses'}</button>}
      <div className="course-grid">
        {shown.map((c) => (
          <article className="course-card" id={`course-${c.id}`} key={c.id}>
            <div className="course-cover">
              <BookOpen size={30} />
              <span>{c.category}</span>
              <button
                type="button"
                className="icon-action course-share"
                aria-label={`Share ${c.title}`}
                title="Share course"
                onClick={(event) => {
                  event.stopPropagation();
                  shareCourse(c);
                }}
              >
                <Share2 size={16} />
              </button>
              {shareFeedback?.courseId === c.id && (
                <span className="course-share-feedback" role="status">
                  {shareFeedback.message}
                </span>
              )}
              {user.role === 'STUDENT' && (
                <button
                  type="button"
                  className="icon-action course-bookmark"
                  aria-label={saved.includes(c.id) ? `Remove bookmark from ${c.title}` : `Bookmark ${c.title}`}
                  aria-pressed={saved.includes(c.id)}
                  title={saved.includes(c.id) ? 'Remove bookmark' : 'Bookmark course'}
                  disabled={saving !== null}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleSaved(c.id);
                  }}
                >
                  <Bookmark size={16} fill={saved.includes(c.id) ? 'currentColor' : 'none'} />
                </button>
              )}
            </div>

            <div className="course-body">
              <span className={`level level-${c.level.toLowerCase()}`}>{c.level}</span>
              {user.role === 'STUDENT' && enrolled.includes(c.id) && (
                <span className="level level-enrolled">Enrolled</span>
              )}
              <h3>{highlightTitle(c.title, q)}</h3>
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

              {user.role === 'STUDENT' && !enrolled.includes(c.id) && (
                <button
                  className="primary full-btn"
                  disabled={enrolling!==null}
                  onClick={() => enroll(c.id)}
                >
                  Enroll now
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
