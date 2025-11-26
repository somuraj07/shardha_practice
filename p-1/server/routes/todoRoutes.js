import express from "express";
import { createTodo, deleteTodo, getTodos, updatedTodo } from "../controllers/todoController.js";

const router = express.Router();

router.get('/',getTodos);
router.post('/',createTodo);
router.put('/:id',updatedTodo);
router.delete('/:id',deleteTodo);
export default router



