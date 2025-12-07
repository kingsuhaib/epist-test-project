import express, { Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './APIs';
import { Request } from './express';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Extract current user from header
app.use((req: Request, _res: Response, next: NextFunction) => {
  const userIdHeader = req.headers['x-current-user-id'];
  if (userIdHeader && typeof userIdHeader === 'string') {
    const userId = parseInt(userIdHeader, 10);
    if (!isNaN(userId)) {
      req.currentUserId = userId;
    }
  }
  next();
});

// Routes
app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'Welcome to the EPIST API!' });
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Mount all API routes
app.use('/api', apiRoutes);

// Error handling middleware
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Handle port already in use error
server.on('error', (error: NodeJS.ErrnoException) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Error: Port ${PORT} is already in use. Please close the other process or choose a different port.`);
    process.exit(1);
  } else {
    console.error('Server error:', error);
    process.exit(1);
  }
});

