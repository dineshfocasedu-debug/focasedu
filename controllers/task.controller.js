import Task from "../models/task.model.js";

export const getTask=async(req,res)=>{
try {
const task=await Task.find()
res.status(200).json(task)
    
} catch (error) {
    res.status(500).json({message:error.message})
}
}
export const createTask=async(req,res)=>{
    try {
        const {title,description}=req.body
        if(!title || !description){
res.status(500).josn({message:"All fields are required"})
        }
        const task=await Task.create({title,description})
        res.status(200).json(task)
    } catch (error) {
         res.status(500).json({message:error.message})
    }
}
export const updateTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const id = req.params.id;

    const tasks = await Task.findByIdAndUpdate(
      id,
      {
        title: req.body.title,
        description: req.body.description,
      },
      { new: true }
    );

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTask=async(req,res)=>{
    try {
         const id=req.params.id
        const task=await Task.findByIdAndDelete(id)
        res.status(200).json({message:"Task Deleted"})
    }catch (error) {
         res.status(500).json({message:error.message})
    }
}
export const singleTask=async(req,res)=>{
   try {
     const id=req.params.id
    const task= await Task.findById(id)
    res.status(200).json(task)  
   } catch (error) {
     res.status(500).json({message:error.message})
   }
}