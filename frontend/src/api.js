import axios from 'axios';
const api = axios.create({baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api'});
api.interceptors.request.use(c=>{const t=localStorage.getItem('ls_token');if(t)c.headers.Authorization=`Bearer ${t}`;return c;});
api.interceptors.response.use(r=>r,error=>{if(error.response?.status===401&&!error.config?.url?.startsWith('/auth/')){localStorage.removeItem('ls_token');localStorage.removeItem('ls_user');window.location.replace('/login');}return Promise.reject(error);});
export default api;
