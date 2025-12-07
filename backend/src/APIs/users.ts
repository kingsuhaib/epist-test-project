import { Router, Request, Response } from 'express';
import { User } from '../mock-database/dataLoader';

const router = Router();

/**
 * GET /api/users
 * Get all users
 */
router.get('/', (_req: Request, res: Response) => {
  const users = User.getAll();
  res.json(users);
});

/**
 * GET /api/users/:id
 * Get a user by ID
 */
router.get('/:id', (req: Request, res: Response) => {
  const userId = parseInt(req.params.id);
  const user = User.getById(userId);
  
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

/**
 * POST /api/users
 * Create a new user
 */
router.post('/', (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    
    if (!name || !email) {
      res.status(400).json({ error: 'Name and email are required' });
      return;
    }
    
    const newUser = User.create({ name, email });
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user' });
  }
});

/**
 * PUT /api/users/:id
 * Update a user
 */
router.put('/:id', (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id);
    const user = User.getById(userId);
    
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    
    const { name, email } = req.body;
    
    if (name) user.name = name;
    if (email) user.email = email;
    
    user.save();
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user' });
  }
});

/**
 * DELETE /api/users/:id
 * Delete a user
 */
router.delete('/:id', (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id);
    const user = User.getById(userId);
    
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    
    user.delete();
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

export default router;

