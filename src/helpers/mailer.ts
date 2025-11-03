import nodemailer from "nodemailer"
import bcryptjs from "bcryptjs";
import User from "@/models/userModel";
export async function sendEmail({email,emailType,userId}:any){
    try {
        const hashedToken=await bcryptjs.hash(userId.toString(),10);
        if(emailType==="VERIFY"){
            await User.findByIdAndUpdate(userId,{verificationToken:hashedToken,verificationTokenExpiry:Date.now()+3600000},{new:true})
        }
        else if(emailType==="RESET"){
            await User.findByIdAndUpdate(userId,{forgotPasswordToken:hashedToken,forgotPasswordTokenExpiry:Date.now()+3600000})
        }
        const transport=nodemailer.createTransport({
            host:"sandbox.smtp.mailtrap.io",
            port:2525,
            secure:false,
            auth:{
                user:"2991869113bb50",
                pass:"bdc3de4e0a550a"
            }
        });
        const mailOption={
            from:"mukesh@gmail.com",
            to:email,
            subject:emailType==="VERIFY"?"Verify your email":"Reset your password",
            html:`<p>Click<a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">here</a>to ${emailType==="VERIFY"?"verify your email":"reset your password"}</p>`
        }
        const mailResponse=await transport.sendMail(mailOption);
        return mailResponse;
    } catch (error:any) {
        throw new Error(error.message);
    }
}