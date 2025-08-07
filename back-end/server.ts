import express, { Request, Response } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import userRouter from './Routes/user';
import announcementRoutes from './Routes/announcement';
import quizRoutes from './Routes/quiz';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/coligo')
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err: Error) => {
    console.error('Error connecting to MongoDB:', err);
  });

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.use('/', userRouter);
app.use('/api/announcements', announcementRoutes);
app.use('/api/quizzes', quizRoutes);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
