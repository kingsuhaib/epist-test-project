'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ThoughtsPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to home page since Thoughts is now the default route
    router.replace('/');
  }, [router]);

  return null;
}
