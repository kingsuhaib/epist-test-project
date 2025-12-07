const CURRENT_USER_KEY = 'currentUserId';

/**
 * Get the current user ID from localStorage
 * @returns The user ID as a number, or null if not set
 */
export function getCurrentUser(): number | null {
  if (typeof window === 'undefined') {
    return null; // SSR safety
  }
  
  const userId = localStorage.getItem(CURRENT_USER_KEY);
  return userId ? parseInt(userId, 10) : null;
}

/**
 * Save the current user ID to localStorage
 * @param userId The user ID to save
 */
export function setCurrentUser(userId: number): void {
  if (typeof window === 'undefined') {
    return; // SSR safety
  }
  
  localStorage.setItem(CURRENT_USER_KEY, userId.toString());
}

/**
 * Remove the current user from localStorage
 */
export function clearCurrentUser(): void {
  if (typeof window === 'undefined') {
    return; // SSR safety
  }
  
  localStorage.removeItem(CURRENT_USER_KEY);
}

