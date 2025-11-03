import mongoose,{Schema,model} from "mongoose";
const userSchema=new Schema(
    {
        username:{
            type:String,
            required:[true,"Please provide username"],
            unique:true
        },
        email:{
            type:String,
            required:[true,"Please provide email"],
            unique:true
        },
        password:{
            type:String,
            required:[true,"Password is required"]
        },
        isVerified:{
            type:Boolean,
            default:false
        },
        isAdmin:{
            type:Boolean,
            default:false
        },
        forgotPasswordToken:String,
        forgotPasswordTokenExpiry:Date,
        verificationToken:String,
        verificationTokenExpiry:Date,

    },{timestamps:true});
    const User=mongoose.models.User || model("User",userSchema);
    export default User;