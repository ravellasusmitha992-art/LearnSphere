import {useEffect,useState} from 'react';
import api from '../api';
import PasswordForm from './PasswordForm';
export default function Profile({onSaved}){
 const [form,setForm]=useState(null),[message,setMessage]=useState('Loading profile…'),[busy,setBusy]=useState(false);
 useEffect(()=>{api.get('/profile').then(r=>{setForm(r.data);setMessage('');}).catch(()=>setMessage('Unable to load profile.'));},[]);
 async function save(e){e.preventDefault();setBusy(true);try{const {data}=await api.put('/profile',{fullName:form.fullName,headline:form.headline,avatarUrl:form.avatarUrl});setForm(data);onSaved?.(data);setMessage('Profile saved.');}catch(e){setMessage(e.response?.data?.message||'Unable to save profile.');}finally{setBusy(false);}}
 return <main className="content"><div className="page-heading"><h1>My profile</h1></div><section className="panel">{form&&<form className="stack-form" onSubmit={save}><label>Full name<input required maxLength={120} value={form.fullName} onChange={e=>setForm({...form,fullName:e.target.value})}/></label><label>Email<input readOnly value={form.email}/></label><label>Role<input readOnly value={form.role}/></label><label>Headline<input maxLength={180} value={form.headline} onChange={e=>setForm({...form,headline:e.target.value})}/></label><label>Avatar URL<input type="url" maxLength={255} value={form.avatarUrl} onChange={e=>setForm({...form,avatarUrl:e.target.value})}/></label><button className="primary" disabled={busy}>Save profile</button></form>}<p role="status">{message}</p></section><PasswordForm/></main>;
}
