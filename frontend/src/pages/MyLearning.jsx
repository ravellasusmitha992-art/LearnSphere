
import { useEffect, useState, useRef } from 'react';
import { BookOpen, CheckCircle, PlayCircle } from 'lucide-react';

import api from '../api';

export default function MyLearning() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [filter,setFilter]=useState("all");
  const [msg, setMsg] = useState('');
  const request = useRef(0);
  const [busy,setBusy]=useState(false);

  async function load() {
    const r = await api.get('/enrollments/me');
    setItems(r.data);
  }

  useEffect(() => {
    load().catch(()=>setMsg("Unable to load enrollments."));
  }, []);

  async function open(id) {
    const version = ++request.current;
    setSelected(id);
    setLessons([]);
    try{const r = await api.get(`/lessons/course/${id}`);if(version===request.current)setLessons(r.data);}catch{if(version===request.current)setMsg("Unable to load lessons.");}
  }

  async function complete(id,undo=false) {
    if(busy)return; const version=request.current; setBusy(true);
    try{if(undo)await api.delete(`/lessons/${id}/complete`);else await api.post(`/lessons/${id}/complete`);await load();}catch{setMsg("Unable to update progress.");return;}finally{setBusy(false);}

    if (selected && version===request.current) {
      open(selected);
    }

    setMsg('Lesson progress updated.');
  }

  return (
    <main className="content">
      <div className="page-heading">
        <div>
          <p className="kicker">YOUR PROGRESS</p>
          <h1>My Learning Journey</h1>
          <p className="muted">Pick a course and keep making progress on your learning goals.</p>
        </div>
      </div>

      {msg && <p className="notice">{msg}</p>}

      <div className="learning-layout">
        <section className="panel">
          <h2>Your Enrolled Courses</h2>

          <label className="stack-form">Filter courses<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All courses</option><option value="ACTIVE">In progress</option><option value="COMPLETED">Completed</option></select></label>
          {items.filter(x=>filter==="all"||x.status===filter).map((x) => (
            <button
              className={`learning-item ${
                selected === x.courseId ? 'selected' : ''
              }`}
              key={x.id}
              onClick={() => open(x.courseId)}
            >
              <span className="learning-icon">
                <BookOpen />
              </span>

              <span>
                <strong>{x.title}</strong>
                <small>
                  {x.category} · {x.status} · {x.completedCount || 0}/{x.lessonCount || 0} lessons
                </small>
                <progress className="course-progress" aria-label={`Progress in ${x.title}`} value={x.completedCount||0} max={x.lessonCount||1}/>
              </span>
            </button>
          ))}

          {!items.length && (
            <p className="muted">
              You have not enrolled in any courses yet.
            </p>
          )}
        </section>

        <section className="panel lesson-panel">
          <h2>Lessons in This Course</h2>

          {lessons.map((l) => (
            <div className="lesson-row" key={l.id}>
              <div>
                <PlayCircle size={18} />
                <span>
                  <strong>
                    {l.sequenceNumber}. {l.title}
                  </strong>
                  <small>{l.content}</small>
                  {/^https?:\/\//i.test(l.videoUrl||'')&&<a href={l.videoUrl} target="_blank" rel="noopener noreferrer">Watch video</a>}
                </span>
              </div>

              {l.completed ? (
                <span className="completed">
                  <CheckCircle size={15} /> Done <button className="secondary" disabled={busy} onClick={()=>complete(l.id,true)}>Undo</button>
                </span>
              ) : (
                <button
                  className="secondary"
                  disabled={busy} onClick={() => complete(l.id)}
                >
                  Mark complete
                </button>
              )}
            </div>
          ))}

          {selected && !lessons.length && (
            <p className="muted">
              Lessons for this course will appear here soon.
            </p>
          )}

          {!selected && (
            <p className="muted">
              Select an enrolled course to view its lessons.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
