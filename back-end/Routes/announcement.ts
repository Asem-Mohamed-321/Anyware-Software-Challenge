import express, { Request, Response } from 'express';
import Announcement from '../Schemas/announcement';

const router = express.Router();

// Get all announcements (latest first)
router.get('/', async (req: Request, res: Response) => {
  try {
    const data = await Announcement.find().sort({ createdAt: -1 });
    res.json(data); 
  } catch (err) {
    res.status(500).send('Error fetching announcements');
  }
});

// Get one announcement
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const data = await Announcement.findById(req.params.id);
    if (!data) return res.status(404).send('Announcement not found');
    res.json(data);
  } catch (err) {
    res.status(500).send('Error fetching announcement');
  }
});

// Create a new announcement
router.post('/', async (req: Request, res: Response) => {
  try {
    const newAnn = await Announcement.create(req.body);
    res.status(201).json(newAnn);
  } catch (err) {
    res.status(500).send('Error creating announcement');
  }
});

// Update an announcement
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const updated = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).send('Announcement not found');
    res.json(updated);
  } catch (err) {
    res.status(500).send('Error updating announcement');
  }
});

// Delete an announcement
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ message: 'Announcement deleted' });
  } catch (err) {
    res.status(500).send('Error deleting announcement');
  }
});

export default router;
