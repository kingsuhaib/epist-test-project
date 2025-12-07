# Backend - Express API

This is the backend API server built with Node.js, Express, and TypeScript.

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **TypeScript** - Type-safe JavaScript
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **nodemon** - Development auto-reload
- **ts-node** - TypeScript execution for development

## Mock ORM

The backend includes a custom Mock ORM system for managing data persistence to JSON files.

### Features

- **BaseModel**: Abstract base class providing CRUD operations
- **File-based persistence**: Data is stored in JSON files
- **Auto-save**: Changes are automatically persisted to disk
- **Type-safe**: Full TypeScript support with interfaces

### Models

Each model extends `BaseModel` and includes:

- `create(data)` - Create and save a new record
- `getAll()` - Get all records
- `getById(id)` - Find a record by ID
- `save()` - Save changes to the current instance
- `delete()` - Delete the current record

### Example Usage

```typescript
import { User, Thought } from './mock-database/dataLoader';

// Create a new user
const user = User.create({
  name: 'John Doe',
  email: 'john@example.com'
});

// Update a user
user.name = 'Jane Doe';
user.save();

// Find by ID
const foundUser = User.getById(1);

// Get all users
const allUsers = User.getAll();

// Delete a user
user.delete();

// Work with thoughts
const thought = Thought.create({
  createdUser: 1,
  text: 'This is a new thought'
});

// Get thoughts by user
const userThoughts = Thought.getByUserId(1);
```

### Running the ORM Example

```bash
npm run example
```

Or manually:

```bash
npx ts-node src/mock-database/ormExample.ts
```

## Project Structure

```
backend/
├── src/
│   ├── mock-database/
│   │   ├── models/
│   │   │   ├── User.ts          # User model extending BaseModel
│   │   │   └── Thought.ts       # Thought model extending BaseModel
│   │   ├── seeders/
│   │   │   ├── users.json       # User seed data
│   │   │   └── thoughts.json    # Thought seed data
│   │   ├── BaseModel.ts         # Abstract ORM base class
│   │   ├── dataLoader.ts        # Data loading utilities
│   │   └── ormExample.ts        # Example usage
│   └── index.ts                 # Main Express server
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Running the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Production mode:
```bash
npm start
```

## API Endpoints

- `GET /` - Welcome message
- `GET /api/health` - Health check endpoint
- `GET /api/users` - Get all users
- `GET /api/thoughts` - Get all thoughts

## Environment Variables

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode (development/production)
