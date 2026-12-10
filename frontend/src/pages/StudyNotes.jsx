import {useEffect,useState} from 'react';
import api from '../api';
const empty={title:'',body:''};
export default function StudyNotes(){
 const [notes,setNotes]=useState([]),[form,setForm]=useState(empty),[editing,setEditing]=useState(null),[query,setQuery]=useState(''),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
 async function load(){try{setNotes((await api.get('/notes')).data);}catch{setMessage('Unable to load notes.');}}
 useEffect(()=>{load();},[]);
 function reset(){setForm(empty);setEditing(null);}
 async function save(e){e.preventDefault();setBusy(true);try{if(editing)await api.put(`/notes/${editing}`,form);else await api.post('/notes',form);reset();setMessage('Note saved.');await load();}catch(e){setMessage(e.response?.data?.message||'Unable to save note.');}finally{setBusy(false);}}
 async function remove(id){if(!confirm('Delete this note?'))return;setBusy(true);try{await api.delete(`/notes/${id}`);if(editing===id)reset();setMessage('Note deleted.');await load();}catch{setMessage('Unable to delete note.');}finally{setBusy(false);}}
 const shown=notes.filter(n=>`${n.title} ${n.body}`.toLowerCase().includes(query.toLowerCase()));
 return <main className="content"><div className="page-heading"><h1>Study notes</h1></div><div className="manage-layout"><section className="panel"><h2>{editing?'Edit note':'New note'}</h2><form className="stack-form" onSubmit={save}><label>Title<input required maxLength={200} value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label><label>Note<textarea required rows={9} maxLength={6000} value={form.body} onChange={e=>setForm({...form,body:e.target.value})}/></label><button className="primary" disabled={busy}>Save note</button>{editing&&<button type="button" className="secondary" onClick={reset}>Cancel</button>}</form><p role="status">{message}</p></section><section className="panel"><h2>Saved notes</h2><label className="stack-form">Search<input value={query} onChange={e=>setQuery(e.target.value)}/></label>{shown.length===0&&<p>No matching notes.</p>}{shown.map(n=><article className="study-note" key={n.id}><h3>{n.title}</h3><p>{n.body}</p><button className="secondary" disabled={busy} onClick={()=>{setEditing(n.id);setForm({title:n.title,body:n.body});}}>Edit</button> <button className="secondary" disabled={busy} onClick={()=>remove(n.id)}>Delete</button></article>)}</section></div></main>;
}
