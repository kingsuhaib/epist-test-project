import { Router } from 'express';
import usersRouter from './users';
import thoughtsRouter from './thoughts';
import userQuestionRouter from './userQuestion';
import beliefsRouter from './beliefs';

const router = Router();

// Mount all API routes
router.use('/users', usersRouter);
router.use('/thoughts', thoughtsRouter);
router.use('/beliefs', beliefsRouter);
router.use('/userQuestion', userQuestionRouter);

export default router;

