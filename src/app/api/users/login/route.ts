import { connectDB } from "@/dbConfig/dbconfig";
import User from "@/models/userModel.js";
import {NextRequest,NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

connectDB()

export async function POST(request:NextRequest){
    const reqBody=await request.json();
    const {email,password}=reqBody;
    if(!email||!password){
        return NextResponse.json({error:"Email and Password is required"},{status:400});
    }
    const user=await User.findOne({email});
    if(!user){
        return NextResponse.json({error:"user not found"},{status:404})
    }
    const isPasswordValid=await bcrypt.compare(password,user?.password);
    if(!isPasswordValid){
        return NextResponse.json({error:"Password id invalid"},{status:401});
    }
    const tokenData={
        _id:user?._id,
        username:user?.username,
        email:user?.email
    };
    const token=await jwt.sign(
        tokenData,
        process.env.TOKEN_SECRET,
        {
            expiresIn:"1d"
        }
    );
    const response=NextResponse.json({
        message:"User logged in successfully",
        success:true
    });
    response.cookies.set("token",token,{
        httpOnly:true,
        
    });
    return response;
}