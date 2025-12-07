import { Router, Request, Response } from 'express';
import { OpenRouter } from '../AI/OpenRouter';

const router = Router();

/**
 * POST /api/userQuestion
 * Accept a user question, validate it, and return AI response from OpenRouter
 */
router.post('/', async (req: Request, res: Response) => {
  console.log('Received request to /api/userQuestion\n\n\nMORE MORE\n\nPLEASE WORK');
  try {
    const { question } = req.body;
    
    if (!question || typeof question !== 'string') {
      res.status(400).json({ error: 'Question is required and must be a string' });
      return;
    }
    
    // Initialize OpenRouter and validate the question
    const openRouter = new OpenRouter();
    const validationResult = await openRouter.validateAndAnswerQuestion(question);
    
    // Return the validation result regardless of whether it's valid or not
    res.json({ 
      question,
      answer: validationResult.response || 'Please provide a valid question that can be answered.',
      validQuestion: validationResult.validQuestion,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error processing user question:', error);
    
    if (error instanceof Error) {
      res.status(500).json({ 
        error: 'Failed to process question',
        details: error.message 
      });
    } else {
      res.status(500).json({ error: 'Failed to process question' });
    }
  }
});

export default router;

