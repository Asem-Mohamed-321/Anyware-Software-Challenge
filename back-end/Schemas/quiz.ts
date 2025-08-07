import mongoose, { Schema, Document } from 'mongoose';

export interface IQuiz extends Document {
  title: string;
  course: string;
  topic: string;
  dueDate: Date;
}

const quizSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    course: { type: String, required: true },
    topic: { type: String, required: true },
    dueDate: { type: Date, required: true },
  },
  { timestamps: true }
);

export default mongoose.model<IQuiz>('Quiz', quizSchema);
