import mongoose, { Schema, Document } from 'mongoose';

export interface IAnnouncement extends Document {
  sender: string;
  subject: string;
  content: string;
}

const announcementSchema: Schema = new Schema(
  {
    sender: { type: String, required: true },
    subject: { type: String, required: true },
    content: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IAnnouncement>('Announcement', announcementSchema);
