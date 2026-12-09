import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(req) {
    const token = req.cookies.get("adminToken")?.value;

    if (!token) {
        return NextResponse.json(
            {
                success: false,
                message: "Please login first",
            },
            { status: 401 }
        );
    }

    try {
        jwt.verify(token, process.env.JWT_SECRET);

        return NextResponse.next();

    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: "Invalid or expired token",
            },
            { status: 401 }
        );
    }
}

export const config = {
    matcher: [
        "/api/contacts/:path*",
        "/api/projects/:path*",
    ],
};