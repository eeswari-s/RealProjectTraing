import "./Config/env.js";
import express from "express";
import cors from "cors"; 
import connectDB  from "./Config/db.js";
import authRoutes from "./Routers/AuthRouter.js";
import jobRoutes from "./Routers/JobRouter.js";



const app = express();

app.use(cors());
app.use(express.json());

//=======================================
//routes
//=======================================
app.use("/api/auth",authRoutes);
app.use("/api/jobs",jobRoutes);






app.get("/",(req,res)=>{
    res.send("ATS backend running successfully");
});

const PORT=process.env.PORT || 5000;

const startServer=async()=>{
    await connectDB();

    app.listen(PORT,()=>{
        console.log("server is running on port : ",PORT);
    });

};

startServer();