import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Contact from "@/models/Contact";

export async function GET(req, { params }) {
    try {
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid contact ID" },
                { status: 400 }
            );
        }

        await connectDB();

        const contact = await Contact.findById(id);

        if (!contact) {
            return NextResponse.json(
                { success: false, message: "Contact not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: contact,
        });

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { success: false, message: "Server error" },
            { status: 500 }
        );
    }
}

export async function PUT(req, { params }) {
    try {
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid contact ID" },
                { status: 400 }
            );
        }

        const { name, email, message } = await req.json();

        if (!name || !email || !message) {
            return NextResponse.json(
                { success: false, message: "All fields are required" },
                { status: 400 }
            );
        }

        await connectDB();

        const contact = await Contact.findByIdAndUpdate(
            id,
            { name, email, message },
            { new: true, runValidators: true }
        );

        if (!contact) {
            return NextResponse.json(
                { success: false, message: "Contact not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Contact updated successfully",
            data: contact,
        });

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { success: false, message: "Update failed" },
            { status: 500 }
        );
    }
}


export async function DELETE(req, { params }) {
    try {
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid contact ID" },
                { status: 400 }
            );
        }

        await connectDB();

        const contact = await Contact.findByIdAndDelete(id);

        if (!contact) {
            return NextResponse.json(
                { success: false, message: "Contact not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Contact deleted successfully",
        });

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { success: false, message: "Delete failed" },
            { status: 500 }
        );
    }
}