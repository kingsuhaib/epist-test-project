import { Router, Response } from 'express';
import { Request } from '../express';
import { Thought, Belief } from '../mock-database/dataLoader';

const router = Router();

/**
 * GET /api/thoughts
 * Get all thoughts
 */
router.get('/', (_req: Request, res: Response) => {
  const thoughts = Thought.getAll();
  const currentUserId = _req.currentUserId;

  const thoughtsWithBeliefs = thoughts.map(thought => {
    const beliefCounts = Belief.getCountsByThoughtId(thought.id);

    // Check if current user has believed
    let userBelief = null;
    let userBeliefId = null;
    if (currentUserId) {
      const belief = Belief.getByUserAndThought(currentUserId, thought.id);
      if (belief) {
        userBelief = belief.type;
        userBeliefId = belief.id;
      }

    }

    return {
      ...thought,
      beliefCounts,
      userBelief,
      userBeliefId
    };
  });

  res.json(thoughtsWithBeliefs);
});

/**
 * GET /api/thoughts/:id
 * Get a thought by ID
 */
router.get('/:id', (req: Request, res: Response) => {
  const thoughtId = parseInt(req.params.id);
  const thought = Thought.getById(thoughtId);

  if (thought) {
    res.json(thought);
  } else {
    res.status(404).json({ error: 'Thought not found' });
  }
});

/**
 * GET /api/thoughts/user/:userId
 * Get thoughts by user ID
 */
router.get('/user/:userId', (req: Request, res: Response) => {
  const userId = parseInt(req.params.userId);
  const thoughts = Thought.getByUserId(userId);
  res.json(thoughts);
});

/**
 * POST /api/thoughts
 * Create a new thought
 */
router.post('/', (req: Request, res: Response) => {
  try {
    const { text } = req.body;

    // Get current user from middleware
    const createdUser = req.currentUserId;

    if (!createdUser) {
      res.status(401).json({ error: 'User authentication required' });
      return;
    }

    if (!text) {
      res.status(400).json({ error: 'text is required' });
      return;
    }

    const newThought = Thought.create({ createdUser, text });
    res.status(201).json(newThought);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create thought' });
  }
});

/**
 * PUT /api/thoughts/:id
 * Update a thought
 */
router.put('/:id', (req: Request, res: Response) => {
  try {
    const thoughtId = parseInt(req.params.id);
    const thought = Thought.getById(thoughtId);

    if (!thought) {
      res.status(404).json({ error: 'Thought not found' });
      return;
    }

    const { text, createdUser } = req.body;

    if (text) thought.text = text;
    if (createdUser) thought.createdUser = createdUser;

    thought.save();
    res.json(thought);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update thought' });
  }
});

/**
 * DELETE /api/thoughts/:id
 * Delete a thought
 */
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const thoughtId = parseInt(req.params.id);
    const thought = Thought.getById(thoughtId);

    if (!thought) {
      res.status(404).json({ error: 'Thought not found' });
      return;
    }

    thought.delete();
    res.json({ message: 'Thought deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete thought' });
  }
});

export default router;

