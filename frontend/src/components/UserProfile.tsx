'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { User } from '@/types/user';
import { getUsers } from '@/services/api';
import { getCurrentUser, setCurrentUser } from '@/utils/auth';

export default function UserProfile() {
  const [loggedInUser, setLoggedInUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const fetchedUsers = await getUsers();
        setUsers(fetchedUsers);
        
        if (fetchedUsers.length > 0) {
          // Check localStorage for saved user ID
          const savedUserId = getCurrentUser();
          let userToSet: User | null = null;
          
          // If we have a saved user ID, try to find that user
          if (savedUserId !== null) {
            userToSet = fetchedUsers.find(u => u.id === savedUserId) || null;
          }
          
          // Fall back to first user if saved user not found
          if (!userToSet) {
            userToSet = fetchedUsers[0];
          }
          
          // Set the user and save to localStorage
          setLoggedInUser(userToSet);
          setCurrentUser(userToSet.id);
        }
      } catch (error) {
        console.error('Failed to fetch users:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleUserChange = (user: User) => {
    // Save to localStorage and reload the page
    setCurrentUser(user.id);
    window.location.reload();
  };

  if (isLoading) {
    return (
      <div className="flex items-center gap-2">
        <div className="h-10 w-10 rounded-full bg-gray-300 animate-pulse"></div>
        <div className="h-4 w-32 bg-gray-300 rounded animate-pulse"></div>
      </div>
    );
  }

  if (!loggedInUser) {
    return <div className="text-gray-500">No users available</div>;
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        {/* User Icon */}
        <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
          {loggedInUser.name.charAt(0).toUpperCase()}
        </div>
        
        {/* User Info */}
        <div className="text-left">
          <div className="font-semibold text-gray-800">{loggedInUser.name}</div>
          <div className="text-sm text-gray-600">{loggedInUser.email}</div>
        </div>

        {/* Dropdown Arrow */}
        <svg
          className={`h-5 w-5 text-gray-600 transition-transform ${
            isDropdownOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsDropdownOpen(false)}
          ></div>

          {/* Dropdown Content */}
          <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-20 max-h-96 overflow-y-auto">
            <div className="py-2">
              {/* Profile Link */}
              <Link
                href={`/user/${loggedInUser.id}`}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100"
                onClick={() => setIsDropdownOpen(false)}
              >
                <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="font-medium text-gray-800">Profile</span>
              </Link>
              
              <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">
                Switch User
              </div>
              {users.map((user) => (
                <button
                  key={user.id}
                  onClick={() => handleUserChange(user)}
                  className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
                    loggedInUser.id === user.id ? 'bg-blue-50' : ''
                  }`}
                >
                  <div
                    className={`h-8 w-8 rounded-full flex items-center justify-center text-white font-semibold ${
                      loggedInUser.id === user.id ? 'bg-blue-600' : 'bg-gray-400'
                    }`}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-left flex-1">
                    <div className="font-medium text-gray-800 text-sm">
                      {user.name}
                    </div>
                    <div className="text-xs text-gray-600">{user.email}</div>
                  </div>
                  {loggedInUser.id === user.id && (
                    <svg
                      className="h-5 w-5 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

