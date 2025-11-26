import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name , email, password }= body;
        if(!name || !email || !password){
            return NextResponse.json({message : "all fields are required"});
        }
        const existing = await prisma.admin.findUnique({where: {email}});
        if(existing){
            return NextResponse.json({message : "Admin already exists"}, {status: 400});
        }
        const hashed = await bcrypt.hash(password, 10);
        const user = await prisma.admin.create({
            data: {
                name,
                email,
                password:hashed
            }
        });
        return NextResponse.json({message : "Admin created successfully", user}, {status: 201});
        
    } catch (error) {
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}