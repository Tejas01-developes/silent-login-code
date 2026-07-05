
import { useRouter } from "next/navigation";
import { useAuth } from "./authcontext";
import { ReactNode, useEffect, useState } from "react";

interface ProtectedRouteProps {
    children: ReactNode;
}


const protectedroute=({children}:ProtectedRouteProps)=>{
    const router=useRouter()
   const{isAuth,loading}=useAuth()
    
    useEffect(()=>{
      
        if(!loading && !isAuth){
            router.replace("/")
        }
    },[isAuth,router])
    
    if(loading){
        return <h1>Loading....</h1>
    }
    return children
}


export default protectedroute

