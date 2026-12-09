import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Admin from "@/models/Admin";
import bcrypt from "bcryptjs";

export async function POST(req) {
    try {
        await connectDB();

        const { username, email, password } = await req.json();

        if (!username || !email || !password) {
            return NextResponse.json(
                {
                    success: false,
                    message: "All fields are required"
                },
                { status: 400 }
            );
        }

        if (password.length < 8) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Password must be at least 8 characters"
                },
                { status: 400 }
            );
        }

        const existingAdmin = await Admin.findOne({
            $or: [
                { email: email.toLowerCase() },
                { username }
            ]
        });

        if (existingAdmin) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Admin already exists"
                },
                { status: 409 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const admin = await Admin.create({
            username,
            email: email.toLowerCase(),
            password: hashedPassword
        });

        return NextResponse.json(
            {
                success: true,
                message: "Admin created successfully",
                data: {
                    id: admin._id,
                    username: admin.username,
                    email: admin.email
                }
            },
            { status: 201 }
        );
        
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Registration failed"
            },
            { status: 500 }
        );
    }
}