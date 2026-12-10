import {useState} from 'react';
import api from '../api';
export default function PasswordForm(){
 const [currentPassword,setCurrent]=useState(''),[newPassword,setNew]=useState(''),[confirm,setConfirm]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 async function submit(e){e.preventDefault();if(newPassword!==confirm){setMessage('Passwords do not match.');return;}setBusy(true);try{await api.put('/account/password',{currentPassword,newPassword});setCurrent('');setNew('');setConfirm('');setMessage('Password updated.');}catch(e){setMessage(e.response?.data?.message||'Unable to update password.');}finally{setBusy(false);}}
 return <section className="panel"><h2>Change password</h2><form className="stack-form" onSubmit={submit}><label>Current password<input type="password" autoComplete="current-password" required value={currentPassword} onChange={e=>setCurrent(e.target.value)}/></label><label>New password<input type="password" autoComplete="new-password" required minLength={8} maxLength={72} value={newPassword} onChange={e=>setNew(e.target.value)}/></label><label>Confirm password<input type="password" autoComplete="new-password" required value={confirm} onChange={e=>setConfirm(e.target.value)}/></label><button className="primary" disabled={busy}>Update password</button></form><p role="status">{message}</p></section>;
}
