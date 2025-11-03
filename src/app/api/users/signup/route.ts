import { connectDB } from "@/dbConfig/dbconfig";
import User from "@/models/userModel.js";
import { NextRequest,NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";
connectDB()
export async function POST(request:NextRequest){
    try {
        const reqBody=await request.json();
        const {username,email,password}=reqBody;
        if(
            [username,email,password].some((field)=>!field || field.trim()==="")
        ){
            return NextResponse.json({error:"All fields are required"},{status:400})
        }
        const user=await User.findOne({email});
        if(user){
            return NextResponse.json({error:"User already exist"},{status:409});
        }
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);
        const newUser=await new User({
            username,
            email,
            password:hashedPassword
        });
        const savedUser=await newUser.save();
        if(!savedUser){
            return NextResponse.json({error:"Something went wrong while saving the user"},{status:500});
        }
        await sendEmail({email,emailType:"VERIFY",userId:savedUser._id})
        return NextResponse.json({
            message:"User created successfully",
            success:true,
            savedUser
        })
    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:500})
    }
}