import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
export async function POST(request: Request) {
    const JWT_SECRET = process.env.JWT_SECRET;
    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined in the environment variables.");
    }
    try {
        const body =  await request.json();
        const { email, password } = body;
        if (!email || !password) {
            return NextResponse.json({
                message: "Email and Password are required"
            }, {
                status: 400
            })
        }
        const user = await prisma.admin.findUnique({where: { email }});
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return NextResponse.json({
                message: "Invalid Credentials"
            }, {
                status: 401
            })
        }
        const token = jwt.sign({
            id: user.id,
            email: user.email,
            name: user.name
        }, JWT_SECRET, { expiresIn: '1h' });
        return NextResponse.json({
            message: "Signin Successful",
            token},{ status: 200});
    } catch (error) {
        return NextResponse.json({
            message: "Internal Server Error"
        }, {
            status: 500
        })
    }
}