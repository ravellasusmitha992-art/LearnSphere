import {useEffect,useState} from 'react';
import api from '../api';
export default function CourseRoster({course,onClose}){
 const [rows,setRows]=useState([]),[query,setQuery]=useState(''),[status,setStatus]=useState('Loading learners…');
 useEffect(()=>{let active=true;api.get(`/courses/${course.id}/students`).then(r=>{if(active){setRows(r.data);setStatus('');}}).catch(()=>{if(active)setStatus('Unable to load learners.');});return()=>{active=false;};},[course.id]);
 const shown=rows.filter(r=>`${r.fullName} ${r.email} ${r.status}`.toLowerCase().includes(query.toLowerCase()));
 return <section className="panel"><h2>Learners: {course.title}</h2><button className="secondary" onClick={onClose}>Close roster</button><label className="stack-form">Search learners<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name, email or status"/></label>{status?<p role="status">{status}</p>:<><p>{shown.length} of {rows.length} learners</p>{shown.map(r=><div className="manage-course" key={r.id}><div className="manage-course-info"><strong>{r.fullName}</strong><small>{r.email}</small></div><span>{r.status}</span></div>)}</>}</section>;
}
