import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Project from "@/models/Project";

export async function POST(req) {
    try {
        await connectDB();

        const {
            title,
            description,
            image,
            liveLink,
            githubLink,
            technologies
        } = await req.json();

        if (!title || !description) {
            return NextResponse.json(
                { success: false, message: "Title and description required" },
                { status: 400 }
            );
        }

        const project = await Project.create({
            title,
            description,
            image,
            liveLink,
            githubLink,
            technologies
        });

        return NextResponse.json({
            success: true,
            message: "Project created successfully",
            data: project
        }, { status: 201 });

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { success: false, message: "Server error" },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        await connectDB();

        const projects = await Project.find().sort({
            createdAt: -1
        });

        return NextResponse.json({
            success: true,
            count: projects.length,
            data: projects
        });

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch projects" },
            { status: 500 }
        );
    }
}