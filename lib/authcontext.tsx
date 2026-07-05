"use client"

import { ReactNode, createContext, useContext, useState } from "react";
import api from "./axios";
import { setaccess } from "./token";



interface AuthContextType {
    isAuth: boolean;
    login: () => void;
    logout: () => void;
    loading:boolean
}

const Authcontext=createContext<AuthContextType | undefined>(undefined)

export const Authprovider=({children}:{children:ReactNode})=>{

const[isAuth,setisAuth]=useState(false)
const[loading,setloading]=useState(true)

const login=()=>{
    setisAuth(true)
}


const logout=()=>{
    setisAuth(false)
}


const authcheck=async()=>{
try{
 const res=await api.post("/refresh");
 if(res.data.success){
    setaccess(res.data.access)
    login()
 }
}catch(err){
    logout()
}finally{
    setloading(false)
}
}



return(
<Authcontext.Provider value={{isAuth,login,logout,loading}}>{children}</Authcontext.Provider>
)
}


export const useAuth=()=>{
const context=useContext(Authcontext)

if(!context){
    throw new Error("useAuth must be used inside AuthProvider");

}
return context
}