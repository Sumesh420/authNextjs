"use client";
import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function ProfilePage(){
    const [data,setData]=useState("");
    const router=useRouter();
  const logOut=async()=>{
    try {
         const response= await axios.get("/api/users/logout");
         const data=response.data;
         toast.success("Logout Successfully");
         router.push("/login");
    } catch (error:any) {
        toast.error(error.message)
     toast.error("Something went wrong !! Try again")
    }
  }
  const getUserDetails=async()=>{
    try {
        const response=await axios.get("/api/users/me");
        const data=response.data;
       setData(data.data._id);
    } catch (error:any) {
        toast.error(error.message);
        toast.error("Unable to fetch user details")
        
    }
  }
    return (
        <div className="flex flex-col justify-center items-center min-h-screen">
             <h1>Profile page</h1>
             <p>Profile public id</p>
             <h2 className="p-1 rounded bg-green-500">{data===""?"":<Link href={`/profile/${data}`}>get your data</Link>}</h2>
             <button onClick={logOut} className="bg-blue-400 hover:bg-blue-600 text-white rounded-lg font-bold py-2 px-4 mt-3">Logout</button>
             <button onClick={getUserDetails} className="bg-green-800 hover:bg-blue-400 text-white font-bold px-3 py-2 mt-3">getUserDetails</button>
             </div>
    )
}