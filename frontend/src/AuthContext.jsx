import{createContext,useContext,useMemo,useState}from'react';
const C=createContext(null);
export function AuthProvider({children}){const[user,setUser]=useState(()=>{const v=localStorage.getItem('ls_user');return v?JSON.parse(v):null;});
 const login=d=>{localStorage.setItem('ls_token',d.token);const u={fullName:d.fullName,email:d.email,role:d.role};localStorage.setItem('ls_user',JSON.stringify(u));setUser(u);};
 const logout=()=>{localStorage.removeItem('ls_token');localStorage.removeItem('ls_user');setUser(null);};
 const value=useMemo(()=>({user,login,logout}),[user]);return <C.Provider value={value}>{children}</C.Provider>;}
export const useAuth=()=>useContext(C);
