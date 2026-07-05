import React, { useContext, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { setaccess,getaccess } from '@/lib/token'
import api from '@/lib/axios'
import { useAuth } from '@/lib/authcontext'


const Page = () => {
    const[field,setfield]=useState({email:"",password:""})
    const router=useRouter()
    const{login}=useAuth()
    // const token=getaccess()
    // const[token,settoken]=useState()
const handlefield=(e:React.ChangeEvent<HTMLInputElement>)=>{
    setfield({
        ...field,[e.target.name]:e.target.value
    })
}


const loginuser=async()=>{
    if(!field.email || !field.password){
        return alert("Fill all the fields")
      }
try{
    const res=await api.post("/login",field,{withCredentials:true})
    if(res.data.success){
        alert(res.data.message)
        const acctkn=res.data.access
        setaccess(acctkn)
        login()
        // settoken(res.data.access)
        //  router.replace("/home")
         return
    }else{
    alert(res.data.message)
    }
}catch(err){
    alert("login apis failed")
}
}


  return (
    <div>
      <input type="text" name='email' value={field.email} placeholder='Email' onChange={handlefield}/>
      <input type="password" name='password' value={field.password} placeholder='Password' onChange={handlefield} />
      <button onClick={loginuser}>Login</button>

    </div>
  )
}

export default Page
