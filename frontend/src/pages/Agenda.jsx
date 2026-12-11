import RevisionCalculator from '../components/RevisionCalculator';
import {summarizeWorkload} from '../utils/workload';
import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import api from '../api';
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const move=(date,days)=>{const d=new Date(`${date}T12:00:00`);d.setDate(d.getDate()+days);return dateKey(d);};
const destinations={task:'/planner',exam:'/exams',goal:'/goals',milestone:'/milestones'};
export default function Agenda(){
 const [start,setStart]=useState(()=>dateKey(new Date())),[events,setEvents]=useState([]),[filter,setFilter]=useState('all'),[pending,setPending]=useState(false),[loading,setLoading]=useState(true),[error,setError]=useState('');
 const end=move(start,6);
 useEffect(()=>{let active=true;setLoading(true);setError('');setEvents([]);api.get('/agenda',{params:{start,end}}).then(r=>{if(active)setEvents(r.data);}).catch(()=>{if(active)setError('Unable to load agenda.');}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[start,end]);
 const [dailyLimit,setDailyLimit]=useState(120);
 const shown=events.filter(x=>(filter==='all'||x.type===filter)&&(!pending||!x.completed));
 const workload=summarizeWorkload(shown,dailyLimit);
 return <main className="content"><div className="page-heading"><div><h1>Weekly agenda</h1><p>Tasks, exams, goals and milestones in one place.</p></div></div><section className="panel"><div className="workspace-actions"><button className="secondary" onClick={()=>setStart(move(start,-7))}>Previous week</button><button className="secondary" onClick={()=>setStart(dateKey(new Date()))}>Today</button><button className="secondary" onClick={()=>setStart(move(start,7))}>Next week</button><input aria-label="Week start" type="date" value={start} onChange={e=>{if(e.target.value)setStart(e.target.value);}}/></div><p>{start} to {end}</p><div className="workspace-actions"><select aria-label="Event type" value={filter} onChange={e=>setFilter(e.target.value)}>{['all','task','exam','goal','milestone'].map(x=><option key={x}>{x}</option>)}</select><label><input type="checkbox" checked={pending} onChange={e=>setPending(e.target.checked)}/> Pending only</label></div><label>Daily study limit (minutes)<input type="number" min="1" max="1440" value={dailyLimit} onChange={e=>setDailyLimit(Math.max(1,Math.min(1440,Math.floor(Number(e.target.value)||1))))}/></label><p>{workload.filter(day=>day.overload>0).length} overloaded days in this view</p><p>{shown.filter(x=>!x.completed).reduce((n,x)=>n+x.minutes,0)} planned minutes remaining in this view</p></section>{error&&<p role="alert">{error}</p>}{loading?<p>Loading agenda…</p>:!error&&Array.from({length:7},(_,i)=>move(start,i)).map(date=><section key={date} className="panel agenda-day"><h2>{date}</h2>{shown.filter(x=>x.date===date).map(x=><article className="workspace-entry" key={`${x.type}-${x.id}`}><div><strong>{x.title}</strong><p>{x.type} · {x.completed?'Complete':'Pending'} {x.minutes>0?`· ${x.minutes} min`:''}</p></div><Link to={destinations[x.type]}>Manage</Link></article>)}{!shown.some(x=>x.date===date)&&<p className="muted">No entries.</p>}</section>)}<RevisionCalculator/></main>;
}
