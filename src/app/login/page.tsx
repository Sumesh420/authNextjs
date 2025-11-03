"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import  axios  from "axios";
import toast from "react-hot-toast";

export default function LoginPage(){
    const router=useRouter();
    const [user,setUser]=useState({
        email:"",
        password:""
    });
    const [loginButtonDisable,setLoginButtonDisable]=useState(true);
    const [loader,setLoader]=useState(false);
    useEffect(()=>{
        if(user.email.length>0&&user.password.length>0){
            setLoginButtonDisable(false);
        }else{
            setLoginButtonDisable(true);
        }
    },[user]);
    const onLogIn=async()=>{
        try {
            setLoader(true);
            const response=await axios.post("/api/users/login",user);
            const res=response.data;
            console.log(res);
          
                toast.success("Login Successfully");
                router.push("/profile")
           
        } catch (error:any) {
            console.log("Error happend in logging in",error);
            toast.error(error.message)
        }finally{
            setLoader(false);
        }
    }

    return (
        <div className="flex flex-col justify-center items-center min-h-screen py-2">
            <h1>{loader?"Processing":"Login"}</h1>
            <hr />
            <label className="mb-2" htmlFor="email">email</label>
            <input 
            className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-white text-black"
            id="email"
            type="text"
            value={user.email}
            onChange={(e)=>setUser({...user,email:e.target.value})}
            placeholder="email"
            />
            <label className="mb-2" htmlFor="password">password</label>
            <input 
            className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-white text-black"
            id="password"
            type="text"
            value={user.password}
            onChange={(e)=>setUser({...user,password:e.target.value})}
            placeholder="password"
            />
            <button
            onClick={onLogIn}
             className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus-border-gray-600">{loginButtonDisable?"no Login":"Login"}</button>
             <Link href="/signup">Visit SignUp page</Link>
        </div>
    )
}