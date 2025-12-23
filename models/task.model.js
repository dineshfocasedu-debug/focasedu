import mongoose, { model, Schema } from "mongoose";
const schema=new Schema({
    title:{
        type:String,
        required:true

    },
    description:{
        type:String,
        required:true
    }
})
const Task=model("Task",schema);
export default Task;