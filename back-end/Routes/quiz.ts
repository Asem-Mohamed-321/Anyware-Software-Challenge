import express, { Request, Response } from 'express';
import Quiz from '../Schemas/quiz';

const router = express.Router();

// Get all quizzes
router.get('/', async (req: Request, res: Response) => {
  try {
    const data = await Quiz.find().sort({ dueDate: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).send('Error fetching quizzes');
  }
});

// Get one quiz
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const data = await Quiz.findById(req.params.id);
    if (!data) return res.status(404).send('Quiz not found');
    res.json(data);
  } catch (err) {
    res.status(500).send('Error fetching quiz');
  }
});

// Create a quiz
router.post('/', async (req: Request, res: Response) => {
  try {
    const newQuiz = await Quiz.create(req.body);
    res.status(201).json(newQuiz);
  } catch (err) {
    res.status(500).send('Error creating quiz');
  }
});

// Update a quiz
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const updated = await Quiz.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).send('Quiz not found');
    res.json(updated);
  } catch (err) {
    res.status(500).send('Error updating quiz');
  }
});

// Delete a quiz
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await Quiz.findByIdAndDelete(req.params.id);
    res.json({ message: 'Quiz deleted' });
  } catch (err) {
    res.status(500).send('Error deleting quiz');
  }
});

export default router;
