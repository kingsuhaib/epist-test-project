# EPIST Frontend

**Mapping the Belief Genome**

The frontend application for EPIST, built with Next.js, React, and TypeScript.

## Getting Started

First, make sure the backend is running (see backend README), then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework

## Project Structure

```
frontend/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # React components
│   ├── services/         # API service layer
│   └── types/           # TypeScript type definitions
└── public/              # Static assets
```

## Features

- User authentication and profile management
- Real-time user switching
- Responsive design with Tailwind CSS
- Type-safe API integration with backend

## API Configuration

The frontend connects to the backend API at `http://localhost:5000` by default. This can be configured by setting the `NEXT_PUBLIC_API_URL` environment variable.
