import prisma from "../config/db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utilis/jwt.js";
export const signup = async (req,res)=>{
try {
    const {name ,email,password}=req.body;
    if(!name || !email || !password){
        return res.status(400).json({message:"All fields are required"});
    }
    const exist = await prisma.admin.findUnique({where:{email}});
    if(exist){
        return res.status(400).json({message:"Admin already exists"});
    }
    const hashed = await bcrypt.hash(password,10);
    const user = await prisma.admin.create({
        data:{name,email,password:hashed}
    });
    return res.status(201).json({message:"Admin created successfully",user
    })
} catch (error) {
     res.status(500).json({message:"Server Error"});
}
}

export const login = async (req,res)=>{
    try {
        const { email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({message:"All fields are required"});
        }
        const user = await prisma.admin.findUnique({where:{email}});
        if(!user){
            return res.status(400).json({message:"Invalid credentials"});
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid credentials"});
        }
        const token = generateToken({id:user.id,email:user.email});
        return res.status(200).json({message:"Login successful",token});
    } catch (error) {
        res.status(500).json({message:"Server Error"});
    }
}