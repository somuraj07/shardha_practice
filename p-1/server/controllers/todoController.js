import Todo from "../models/Todo.js";

export const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find();
        res.json(todos);
    } catch (error) {
        next(error);
    }
}
export const createTodo = async (req, res) => {
    try {
        const newTodo = new Todo(req.body);
        const savedTod = await newTodo.save();
        res.status(201).json(savedTod);
    } catch (error) {
        next(error);
    }
}

export const updatedTodo = async (req,res)=>{
    try {
        const updateTodo = await Todo.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.json(updateTodo);

    } catch (error) {
        next(error);
    }
}

export const deleteTodo = async (req,res)=>{
    try {
        await Todo.findByIdAndDelete(req.params.id);
        res.json({message:"Todo deleted successfully"});
    } catch (error) {
        next(error);
    }
}