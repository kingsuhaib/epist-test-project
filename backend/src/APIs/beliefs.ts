import { Router, Response } from 'express';
import { Request } from '../express';
import { Belief } from '../mock-database/dataLoader';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  const beliefs = Belief.getAll();
  res.json(beliefs);
});

// POST /api/beliefs
// Create a new belief
router.post('/', (req: Request, res: Response) => {
  try {
    const { thoughtId, type } = req.body;
    const userId = req.currentUserId;
    if (!userId) {
      res.status(401).json({ error: 'User authentication required' });
      return;
    }
    // Check if belief already exists
    const existingBelief = Belief.getByUserAndThought(userId, thoughtId);
    if (existingBelief) {
      res.status(400).json({ error: 'Belief already exists. Use PUT to update.' });
      return;
    }
    const newBelief = Belief.create({ userId, thoughtId, type });
    res.status(201).json(newBelief);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create belief' });
  }
});

router.get('/:id', (req: Request, res: Response) => {
  const beliefId = parseInt(req.params.id);
  const belief = Belief.getById(beliefId);

  if (!belief) {
    res.status(404).json({ error: 'Belief not found' });
    return;
  }

  res.json(belief);
});

router.get('/user/:userId', (req: Request, res: Response) => {
  const userId = parseInt(req.params.userId);
  const beliefs = Belief.getByUserId(userId);
  res.json(beliefs);
});

router.put('/:id', (req: Request, res: Response) => {
  try {
    const beliefId = parseInt(req.params.id);
    const belief = Belief.getById(beliefId);

    if (!belief) {
      res.status(404).json({ error: 'Belief not found' });
      return;
    }
    // Get current user from middleware
    const createdUser = req.currentUserId;
    if (!createdUser) {
      res.status(401).json({ error: 'User authentication required' });
      return;
    }
    if (createdUser !== belief.userId) {
      res.status(401).json({ error: 'The user is not authorized to update this belief' });
      return;
    }
    const { type } = req.body;

    if (type) belief.type = type;

    belief.save();
    res.json(belief);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update belief' });
  }
});

router.delete('/:id', (req: Request, res: Response) => {
  try {
    const beliefId = parseInt(req.params.id);
    const belief = Belief.getById(beliefId);

    if (!belief) {
      res.status(404).json({ error: 'Belief not found' });
      return;
    }

    belief.delete();
    res.json({ message: 'Belief deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete belief' });
  }
});


export default router;
