import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Admin from "@/models/Admin";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
    try {
        await connectDB();

        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Email and password required"
                },
                { status: 400 }
            );
        }

        const admin = await Admin.findOne({
            email: email.toLowerCase()
        });

        if (!admin) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid email or password"
                },
                { status: 401 }
            );
        }

        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid email or password"
                },
                { status: 401 }
            );
        }

        const token = jwt.sign(
            { id: admin._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        const response = NextResponse.json({
            success: true,
            message: "Login successful"
        });

        response.cookies.set("adminToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24
        });

        return response;

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: "Login failed"
            },
            { status: 500 }
        );
    }
}