import mongoose from "mongoose";


const connectDB =async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log("mongodb connected");
    }catch(error){
        console.log("mongodb connection failed: ",errorMonitor.message);
        process.exixt(1);
    }
};

export default connectDB;