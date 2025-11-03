
import mongoose from "mongoose"
export async function connectDB (){
    try {
        await mongoose.connect(process.env.MONGO_URI!);
        const connection=mongoose.connection;
        connection.on("connected",()=>{
            console.log("Hey please smile you database is conected");
        });
        connection.on("error",(error)=>{
            console.log("Something went wrong in db connection");
            console.log("Here the real error",error);
            process.exit(1);
        });
    } catch (error) {
        console.log("SOmething went wrong!!");
        console.log("Here is the error",error);
        process.exit(1);
    }
}