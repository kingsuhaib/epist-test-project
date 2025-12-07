import { Request as ExpressRequest } from 'express';

// Extend Express Request to include currentUserId
export interface Request extends ExpressRequest {
  currentUserId?: number;
}

