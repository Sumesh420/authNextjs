"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
;

export default function SignUpPage(){
    const router=useRouter()
    const [user,setUser]=useState({
        username:"",
        email:"",
        password:""
    });
    const [signupbuttonDisabled,setSignupButtonDisabled]=useState(true);
    const [loading,setLoading]=useState(false);
    useEffect(()=>{
        if(user.username.length>0&&user.email.length>0&&user.password.length>0){
            setSignupButtonDisabled(false)
        }else{
            setSignupButtonDisabled(true);
        }
    },[user])
    const onSignUp=async()=>{
        try {
            setLoading(true);
            const response=await axios.post("api/users/signup",user);
            const res=response.data;
            console.log(res);
            router.push("/login");
        } catch (error:any) {
            console.log(error);
            toast.error(error.message);
        } finally{
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col justify-center items-center min-h-screen py-2">
            <h1>{loading?"Processing":"Signup"}</h1>
            <hr />
            <label className="mb-2" htmlFor="username">username</label>
            <input 
            className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-white text-black"
            id="username"
            type="text"
            value={user.username}
            onChange={(e)=>setUser({...user,username:e.target.value})}
            placeholder="username"
            />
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
            onClick={onSignUp}
             className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus-border-gray-600">{signupbuttonDisabled ?
                "No signup":"SignUp"
             }</button>
             <Link href="/login">Visit login page</Link>
        </div>
    )
}