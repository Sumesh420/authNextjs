import { NextResponse,NextRequest } from "next/server";
import { connectDB } from "@/dbConfig/dbconfig";
import { getDataFromToken } from "@/helpers/getDataFromToken";
import User from "@/models/userModel.js";

connectDB();
export async function GET(request:NextRequest){
    try {
        const tokenData=await getDataFromToken(request);
        const user=await User.findOne({_id:tokenData}).select("-password");
       return NextResponse.json({data:user,success:true},{status:200})
    } catch (error:any) {
     return NextResponse.json({error:error.message,success:false},{
        status:400
     })        
    }
}