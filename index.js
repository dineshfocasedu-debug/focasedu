import express from 'express';
import cors from 'cors';
import connectDB from './DB/connectDB.js';
import dotenv from "dotenv"
import taskRoute from './routes/task.route.js';
dotenv.config()
const app = express();
const PORT = process.env.PORT || 8000;  
connectDB()
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/",(req,res)=>{
    console.log(req.body)
res.send("API is Running")
})

app.use("/task",taskRoute)
app.use("/",(req,res)=>{
res.send("API is Running")
})
app.listen(PORT,()=>{
console.log("Server is Running")
})
