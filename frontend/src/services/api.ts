import { User } from '@/types/user';
import { Thought } from '@/types/thought';
import { getCurrentUser } from '@/utils/auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

/**
 * Get authentication headers including current user ID
 */
function getAuthHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  
  const currentUserId = getCurrentUser();
  if (currentUserId !== null) {
    headers['X-Current-User-Id'] = currentUserId.toString();
  }
  
  return headers;
}

export const getUsers = async (): Promise<User[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/users`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

export const updateUser = async (id: number, updates: Partial<Omit<User, 'id'>>): Promise<User> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/users/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(updates),
    });
    if (!response.ok) {
      throw new Error('Failed to update user');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

export const getThoughts = async (): Promise<Thought[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/thoughts`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      throw new Error('Failed to fetch thoughts');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching thoughts:', error);
    throw error;
  }
};

export interface UserQuestionResponse {
  question: string;
  answer: string;
  validQuestion: boolean;
  timestamp: string;
}

export interface QuestionValidationError {
  error: string;
  message: string;
  validQuestion: false;
}

export const askQuestion = async (question: string): Promise<UserQuestionResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/userQuestion`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ question }),
    });
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to get answer');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error asking question:', error);
    throw error;
  }
};

export const createBelief = async (thoughtId: number, type: 'believe' | 'disbelief' | 'unsure') => {
  const response = await fetch(`${API_BASE_URL}/api/beliefs`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ thoughtId, type })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to belief');
  }

  return response.json();
};

export const deleteBelief = async(beliefId: number) => {
  const response = await fetch(`${API_BASE_URL}/api/beliefs/${beliefId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to delete belief');
  }

  return response.json();
}

export const updateBelief = async (beliefId: number, type: 'believe' | 'disbelief' | 'unsure') => {
  const response = await fetch(`${API_BASE_URL}/api/beliefs/${beliefId}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ type })
  });

  if (!response.ok) {
    throw new Error('Failed to update belief');
  }

  return response.json();
};