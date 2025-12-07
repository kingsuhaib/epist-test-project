import { User } from './models/User';
import { Thought } from './models/Thought';
import { Belief } from './models/Belief';

/**
 * Load users using ORM
 */
export const loadUsers = (): User[] => {
  try {
    return User.getAll();
  } catch (error) {
    console.error('Error loading users:', error);
    return [];
  }
};

/**
 * Load thoughts using ORM
 */
export const loadThoughts = (): Thought[] => {
  try {
    return Thought.getAll();
  } catch (error) {
    console.error('Error loading thoughts:', error);
    return [];
  }
};
export const loadBeliefs = (): Belief[] => {
  try {
    return Belief.getAll();
  } catch (error) {
    console.error('Error loading beliefs:', error);
    return [];
  }
};

// Load data once at startup
export const users = loadUsers();
export const thoughts = loadThoughts();
export const beliefs = loadBeliefs();

// Export the ORM models for direct use
export { User, Thought, Belief };
