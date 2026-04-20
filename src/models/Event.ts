import mongoose, { Schema, model, models } from 'mongoose';

export interface IEvent {
  title: string;
  date: Date;
  basePrice: number;
  tags: string[];
  totalTicketsSold: number;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title for this event.'],
      maxlength: [60, 'Title cannot be more than 60 characters'],
    },
    date: {
      type: Date,
      required: [true, 'Please provide a date for this event.'],
    },
    basePrice: {
      type: Number,
      required: [true, 'Please provide a base price.'],
    },
    tags: {
      type: [String],
      default: [],
    },
    totalTicketsSold: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default models.Event || model<IEvent>('Event', EventSchema);
