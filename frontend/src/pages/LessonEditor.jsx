import {useState} from 'react';
import api from '../api';
const empty={title:'',content:'',videoUrl:'',sequenceNumber:1};
export default function LessonEditor({course}){
 const [form,setForm]=useState(empty),[message,setMessage]=useState(''),[busy,setBusy]=useState(false),[lessons,setLessons]=useState([]);
 async function refresh(){try{setLessons((await api.get(`/lessons/course/${course.id}`)).data);}catch{setMessage('Unable to load lessons.');}}
 async function save(e){e.preventDefault();setBusy(true);try{await api.post(`/courses/${course.id}/lessons`,{...form,sequenceNumber:Number(form.sequenceNumber)});setForm({...empty,sequenceNumber:Number(form.sequenceNumber)+1});setMessage('Lesson added.');await refresh();}catch(e){setMessage(e.response?.data?.message||'Unable to add lesson.');}finally{setBusy(false);}}
 function field(e){setForm({...form,[e.target.name]:e.target.value});}
 return <section className="panel"><h2>Lessons: {course.title}</h2><button className="secondary" onClick={refresh}>Show existing lessons</button>{lessons.map(l=><p key={l.id}>{l.sequenceNumber}. {l.title}</p>)}<form className="stack-form" onSubmit={save}><label>Title<input name="title" required maxLength={200} value={form.title} onChange={field}/></label><label>Content<textarea name="content" maxLength={6000} value={form.content} onChange={field}/></label><label>Video URL<input name="videoUrl" type="url" maxLength={255} value={form.videoUrl} onChange={field}/></label><label>Sequence<input name="sequenceNumber" type="number" min="1" required value={form.sequenceNumber} onChange={field}/></label><button className="primary" disabled={busy}>Add lesson</button></form>{message&&<p role="status">{message}</p>}</section>;
}
