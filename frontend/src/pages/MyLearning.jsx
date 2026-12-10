
import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle, PlayCircle } from 'lucide-react';

import api from '../api';

export default function MyLearning() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [msg, setMsg] = useState('');

  async function load() {
    const r = await api.get('/enrollments/me');
    setItems(r.data);
  }

  useEffect(() => {
    load();
  }, []);

  async function open(id) {
    setSelected(id);
    const r = await api.get(`/lessons/course/${id}`);
    setLessons(r.data);
  }

  async function complete(id) {
    await api.post(`/lessons/${id}/complete`);

    if (selected) {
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

          {items.map((x) => (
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
                  {x.category} · {x.status}
                </small>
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
                </span>
              </div>

              {l.completed ? (
                <span className="completed">
                  <CheckCircle size={15} /> Done
                </span>
              ) : (
                <button
                  className="secondary"
                  onClick={() => complete(l.id)}
                >
                  Mark complete
                </button>
              )}
            </div>
          ))}

          {selected && !lessons.length && (
            <p className="muted">
              No lessons have been added to this course yet.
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
