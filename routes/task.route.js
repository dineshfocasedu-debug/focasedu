import express from 'express';
import { createTask, deleteTask, getTask, singleTask, updateTask } from '../controllers/task.controller.js';
const router=express.Router();
router.get("/:id",singleTask)
router.post("/",createTask)

router.get("/",getTask)
router.put("/:id",updateTask)
router.delete("/:id",deleteTask)
export default router
