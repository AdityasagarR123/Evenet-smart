import { getEvents } from "@/app/actions/events";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import CreateEventDialog from "@/components/create-event-dialog";

export default async function DashboardPage() {
    const events = await getEvents();

    return (
        <div className="container mx-auto py-10 px-4">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Event Management</h1>
                    <p className="text-muted-foreground">Manage and track all your scheduled events.</p>
                </div>
                <CreateEventDialog />
            </div>

            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Upcoming Events</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Event Title</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Base Price</TableHead>
                                    <TableHead>Tags</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {events.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                                            No events found. Create your first event!
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    events.map((event: any) => (
                                        <TableRow key={event._id}>
                                            <TableCell className="font-medium">{event.title}</TableCell>
                                            <TableCell>{new Date(event.date).toLocaleDateString()}</TableCell>
                                            <TableCell>${event.basePrice}</TableCell>
                                            <TableCell>
                                                <div className="flex gap-1">
                                                    {event.tags && event.tags.map((tag: string) => (
                                                        <span key={tag} className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs rounded-full">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="sm">Edit</Button>
                                                <Button variant="ghost" size="sm" className="text-destructive">Delete</Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
