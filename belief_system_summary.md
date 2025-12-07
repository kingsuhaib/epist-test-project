# Belief System Implementation Summary

## Overview
The Belief System allows users to interact with thoughts by expressing their stance. Users can categorize their reaction to a thought into one of three types:
- **Believe**
- **Disbelief**
- **Unsure**

This system is fully integrated into the application, allowing for real-time updates of belief counts and tracking the current user's status on each thought.

## System Architecture

### Backend (`/backend`)

#### Data Model
- **`src/mock-database/models/Belief.ts`**: Defines the `Belief` entity with `userId`, `thoughtId`, and `type` ('believe' | 'disbelief' | 'unsure').
- **`src/mock-database/seeders/beliefs.json`**: Stores the persistence data for beliefs.
- **`src/mock-database/dataLoader.ts`**: Exports the `Belief` model and handles data loading.

#### API Endpoints (`src/APIs/beliefs.ts`)
The system exposes RESTful endpoints mounted at `/api/beliefs`:
- `GET /`: Retrieve all beliefs.
- `POST /`: Create a new belief for a thought.
- `PUT /:id`: Update an existing belief (e.g., changing from 'unsure' to 'believe').
- `DELETE /:id`: Remove a belief.
- `GET /user/:userId`: Retrieve all beliefs for a specific user.

#### Integration
- **`src/APIs/thoughts.ts`**: The Thoughts API aggregates belief data. When fetching thoughts, it calculates the total counts for each belief type and attaches the current user's belief status (`userBelief`) to the response.

### Frontend (`/frontend`)

#### Type Definitions
- **`src/types/thought.ts`**: The `Thought` interface includes:
  - `beliefCounts`: Object containing counts for believe, disbelief, and unsure.
  - `userBelief`: The current user's belief type (if any).
  - `userBeliefId`: The ID of the user's belief record.

#### API Services
- **`src/services/api.ts`**: Provides client-side functions to interact with the backend:
  - `createBelief(thoughtId, type)`
  - `updateBelief(beliefId, type)`
  - `deleteBelief(beliefId)`

#### User Interface
- **`src/app/page.tsx`**:
  - Displays belief counts for each thought.
  - Provides interactive buttons for users to toggle their belief status.
  - Handles optimistic UI updates and server synchronization.

## Key Files
- `backend/src/mock-database/models/Belief.ts`
- `backend/src/APIs/beliefs.ts`
- `backend/src/APIs/thoughts.ts`
- `backend/src/APIs/index.ts`
- `frontend/src/types/thought.ts`
- `frontend/src/services/api.ts`
- `frontend/src/app/page.tsx`
