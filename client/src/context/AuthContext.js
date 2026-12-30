import React,{createContext,useContext,useState} from 'react';
import {user as fictionalUser} from '../services/demo-state';
const AuthContext=createContext(null);
export const AuthProvider=({children})=>{
 const [user,setUser]=useState(null);
 const login=async(email,password)=>{
  if(email!=='demo@example.test'||password!=='demo1234')throw {response:{data:{message:'Use only the displayed fictional demo credentials'}}};
  setUser(fictionalUser);return fictionalUser;
 };
 const register=async()=>{throw {response:{data:{message:'Registration disabled in portfolio demo; use the sample login'}}}};
 const logout=()=>setUser(null);
 return <AuthContext.Provider value={{user,login,register,logout,loading:false}}>{children}</AuthContext.Provider>;
};
export const useAuth=()=>useContext(AuthContext);
