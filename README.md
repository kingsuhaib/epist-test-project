# TestProject

A full-stack web application with a Next.js frontend and Express backend.

## Project Structure

```
TestProject/
├── frontend/          # Next.js React application
│   ├── src/          # Source files
│   ├── public/       # Static assets
│   └── package.json  # Frontend dependencies
│
├── backend/          # Express API server
│   ├── src/          # TypeScript source files
│   │   └── index.ts  # Main server file
│   ├── dist/         # Compiled JavaScript
│   ├── tsconfig.json # TypeScript config
│   └── package.json  # Backend dependencies
│
└── README.md         # This file
```

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

### Backend
- **Node.js** - JavaScript runtime
- **Express 5** - Web framework
- **TypeScript** - Type-safe JavaScript
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **nodemon** - Development auto-reload
- **ts-node** - TypeScript execution

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install frontend dependencies:
```bash
cd frontend
npm install
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Configure environment variables:
```bash
# In the backend directory, create a .env file
cd backend
# Copy .env.example to .env and adjust as needed
```

### Running the Application

#### Development Mode

1. Start the backend server (from backend directory):
```bash
cd backend
npm run dev
```
The backend will run on http://localhost:5000

2. Start the frontend (from frontend directory):
```bash
cd frontend
npm run dev
```
The frontend will run on http://localhost:3000

#### Production Mode

1. Build the frontend:
```bash
cd frontend
npm run build
npm start
```

2. Build and start the backend:
```bash
cd backend
npm run build
npm start
```

## API Endpoints

The backend provides the following endpoints:

- `GET /` - Welcome message
- `GET /api/health` - Health check
- `GET /api/data` - Sample data

## Development

- Frontend hot-reloads on file changes
- Backend auto-restarts with nodemon
- TypeScript provides type checking in the frontend
- ESLint configured for code quality

## Next Steps

- Add authentication
- Set up database connection
- Create more API endpoints
- Build frontend components
- Add testing (Jest, React Testing Library)
- Set up CI/CD pipeline

## License

ISC

