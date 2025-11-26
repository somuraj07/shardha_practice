import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request:Request){
    try {
        const body = await request.json();
        const {title , description ,photo, posterId }= body;
        if(!title || !description || !photo || !posterId){
              return NextResponse.json({message : "pls fill the all details"},{status:201})
        }
        const user = await prisma.post.create({
            data:{
                title,
                description,
                photo,
                poster: {
                    connect: { id: posterId }
                }
            }
        })
    } catch (error) {
        return NextResponse.json({message : "error in blog create"},{status:201})
    }
}
export async function GET(){
    try {
        const posts = await prisma.post.findMany({
            include:{poster: true},
            orderBy:{createdAt:"desc"}
        })
        return NextResponse.json(posts, {status: 200})
    } catch (error) {
                return NextResponse.json({message : "error in blog create"},{status:201})

    }
}