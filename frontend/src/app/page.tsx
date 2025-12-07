'use client';

import { useEffect, useState } from 'react';
import { Thought } from '@/types/thought';
import { User } from '@/types/user';
import { getThoughts, getUsers, createBelief, deleteBelief, updateBelief } from '@/services/api';
import Link from 'next/link';

export default function Home() {
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const beliefButtons = [
    { type: 'believe', label: 'Believe' },
    { type: 'disbelief', label: 'Disbelief' },
    { type: 'unsure', label: 'Unsure' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [fetchedThoughts, fetchedUsers] = await Promise.all([
          getThoughts(),
          getUsers()
        ]);
        setThoughts(fetchedThoughts);
        setUsers(fetchedUsers);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const getUserById = (userId: number): User | undefined => {
    return users.find(user => user.id === userId);
  };

  const handleBelief = async (thoughtId: number, type: 'believe' | 'disbelief' | 'unsure', currentBelief?: 'believe' | 'disbelief' | 'unsure' | null , currentBeliefId?: number | null) => {
    try{
      if (currentBelief === type && currentBeliefId) {
        await deleteBelief(currentBeliefId);
      }
      else if (currentBelief !== type && currentBeliefId) {
        await updateBelief(currentBeliefId, type);
      }
      else{
        await createBelief(thoughtId, type);
      }
      const updatedThoughts = await getThoughts();
      console.log(updatedThoughts);
      setThoughts(updatedThoughts);
    } catch (error) {
      console.error('Failed to create belief:', error);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Thoughts
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Explore affirmative statements and beliefs from our community
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md animate-pulse"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-gray-300 dark:bg-gray-700"></div>
                <div className="h-4 w-32 bg-gray-300 dark:bg-gray-700 rounded"></div>
              </div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
            </div>
          ))}
        </div>
      ) : thoughts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            No thoughts found
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {thoughts.map((thought) => {
            const user = getUserById(thought.createdUser);
            return (
              <div
                key={thought.id}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Link href={user ? `/user/${user.id}` : '#'}>
                    <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold transition-transform duration-300 hover:rotate-[360deg]">
                      {user?.name.charAt(0).toUpperCase() || '?'}
                    </div>
                  </Link>
                  <div>

                    <Link className="font-medium text-gray-900 dark:text-white hover:underline" href={user ? `/user/${user.id}` : '#'}>
                      {user?.name || 'Unknown User'}
                    </Link>

                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {user?.email || ''}
                    </p>
                  </div>
                </div>

                <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
                  {thought.text}
                </p>
                <hr className='border-gray-200 dark:border-gray-700 my-2'/>
                <div className="flex items-center gap-2 px-3 py-1.5">
                  <button onClick={() => handleBelief(thought.id, 'believe',thought.userBelief, thought.userBeliefId)} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${thought.userBelief === 'believe'
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                    }`}>
                      <span>{thought.beliefCounts?.believe || 0}</span>  
                  <span>Believe</span>
                </button>
                  <button onClick={() => handleBelief(thought.id, 'disbelief',thought.userBelief, thought.userBeliefId)} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${thought.userBelief === 'disbelief'
                      ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                    }`}>
                      <span>{thought.beliefCounts?.disbelief || 0}</span>  
                  <span>Disbelief</span>
                </button>
                  <button onClick={() => handleBelief(thought.id, 'unsure',thought.userBelief, thought.userBeliefId)} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${thought.userBelief === 'unsure'
                      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                    }`}>
                      <span>{thought.beliefCounts?.unsure || 0}</span>  
                  <span>Unsure</span>
                </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
