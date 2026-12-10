import{createContext,useContext,useMemo,useState}from'react';
const C=createContext(null);
export function AuthProvider({children}){const[user,setUser]=useState(()=>{const v=localStorage.getItem('ls_user');try{return v&&localStorage.getItem('ls_token')?JSON.parse(v):null;}catch{localStorage.removeItem('ls_user');localStorage.removeItem('ls_token');return null;}});
 const login=d=>{localStorage.setItem('ls_token',d.token);const u={fullName:d.fullName,email:d.email,role:d.role};localStorage.setItem('ls_user',JSON.stringify(u));setUser(u);};
 const updateProfile=d=>{setUser(old=>{const next={...old,fullName:d.fullName};localStorage.setItem("ls_user",JSON.stringify(next));return next;});};
 const logout=()=>{localStorage.removeItem('ls_token');localStorage.removeItem('ls_user');setUser(null);};
 const value=useMemo(()=>({user,login,logout,updateProfile}),[user]);return <C.Provider value={value}>{children}</C.Provider>;}
export const useAuth=()=>useContext(C);
