import { connectDB } from "@/dbConfig/dbconfig";
import User from "@/models/userModel.js"
import { NextRequest, NextResponse } from "next/server";

connectDB()

export async function POST(request:NextRequest){
    try {
        const reqBody=await request.json();
        const {token}=reqBody;
        const user=await User.findOne({verificationToken:token,verificationTokenExpiry:{$gt:Date.now()}});
        if(!user){
            return NextResponse.json({error:"Invalid token",success:false},{status:401});
        }
        user.isVerified=true;
        user.verificationToken=undefined;
        user.verficationTokenExpiry=undefined;
        await user.save();
        return NextResponse.json({message:"Email verification successfull",success:true},{status:200});

    } catch (error:any) {
        return NextResponse.json({error:error.message,success:false},{status:400})
    }
}