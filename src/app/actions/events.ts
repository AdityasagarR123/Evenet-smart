"use server";

import dbConnect from "@/lib/mongodb";
import Event from "@/models/Event";
import { revalidatePath } from "next/cache";

export async function getEvents() {
    try {
        await dbConnect();
        const events = await Event.find({}).sort({ date: 1 });
        return JSON.parse(JSON.stringify(events));
    } catch (e) {
        console.error("Error fetching events:", e);
        return [];
    }
}

export async function createEvent(formData: FormData) {
    const title = formData.get("title") as string;
    const date = formData.get("date") as string;
    const basePrice = parseFloat(formData.get("basePrice") as string);

    try {
        await dbConnect();
        const event = await Event.create({
            title,
            date: new Date(date),
            basePrice,
            tags: [],
            totalTicketsSold: 0
        });
        
        revalidatePath("/dashboard");
        return { success: true, id: event._id.toString() };
    } catch (e) {
        console.error("Error creating event:", e);
        return { success: false, error: e instanceof Error ? e.message : "Failed to create event" };
    }
}

export async function deleteEvent(id: string) {
    try {
        await dbConnect();
        const result = await Event.findByIdAndDelete(id);
        
        if (!result) {
            return { success: false, error: "Event not found" };
        }
        
        revalidatePath("/dashboard");
        return { success: true };
    } catch (e) {
        console.error("Error deleting event:", e);
        return { success: false, error: "Failed to delete event" };
    }
}
