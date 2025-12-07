/**
 * Example usage of the Mock ORM
 * 
 * This file demonstrates how to use the BaseModel ORM for CRUD operations.
 * Run with: ts-node src/mock-database/ormExample.ts
 */

import { User } from './models/User';
import { Thought } from './models/Thought';

console.log('=== Mock ORM Example ===\n');

// --- 1. READ ALL USERS ---
console.log('1. Loading all users...');
const allUsers = User.getAll();
console.log(`Found ${allUsers.length} users`);
allUsers.slice(0, 3).forEach(user => {
  console.log(`  - ${user.name} (${user.email})`);
});

// --- 2. FIND USER BY ID ---
console.log('\n2. Finding user by ID (id: 1)...');
const user = User.getById(1);
if (user) {
  console.log(`Found: ${user.name} - ${user.email}`);
} else {
  console.log('User not found');
}

// --- 3. CREATE NEW USER ---
console.log('\n3. Creating a new user...');
const newUser = User.create({
  name: 'Test User',
  email: 'test.user@example.com'
});
console.log(`Created user with ID: ${newUser.id}`);

// --- 4. UPDATE EXISTING USER ---
console.log('\n4. Updating the new user...');
newUser.name = 'Updated Test User';
newUser.email = 'updated.test@example.com';
newUser.save();
console.log(`Updated user: ${newUser.name}`);

// Verify the update
const reloadedUser = User.getById(newUser.id);
console.log(`Verification - Reloaded user: ${reloadedUser?.name}`);

// --- 5. WORK WITH THOUGHTS ---
console.log('\n5. Working with thoughts...');
const allThoughts = Thought.getAll();
console.log(`Total thoughts: ${allThoughts.length}`);

// Create a new thought
const newThought = Thought.create({
  createdUser: 1,
  text: 'This is a test thought created via the ORM.'
});
console.log(`Created thought with ID: ${newThought.id}`);

// Get thoughts by user
const userThoughts = Thought.getByUserId(1);
console.log(`User 1 has ${userThoughts.length} thoughts`);

// --- 6. UPDATE A THOUGHT ---
console.log('\n6. Updating a thought...');
newThought.text = 'This thought has been updated!';
newThought.save();
console.log('Thought updated successfully');

// --- 7. DELETE THE TEST RECORDS ---
console.log('\n7. Cleaning up test records...');
newUser.delete();
console.log(`Deleted user with ID: ${newUser.id}`);

newThought.delete();
console.log(`Deleted thought with ID: ${newThought.id}`);

// Verify deletion
const deletedUser = User.getById(newUser.id);
console.log(`User still exists: ${deletedUser !== undefined}`);

console.log('\n=== Example Complete ===');
console.log('Check the JSON files in seeders/ to see the changes!');

