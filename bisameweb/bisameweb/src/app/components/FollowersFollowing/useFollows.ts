import { useState } from 'react';

// Use the user_id field from FollowerUser as the followingId
interface FollowsRequestBody {
  path: string;
  followingId: string; // <-- must match backend expectation
}

interface FollowsResponse {
  success: boolean;
  message?: string;
  [key: string]: any;
}

export function useFollows() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<FollowsResponse | null>(null);


  const follow = async (userid: string) => {
    setLoading(true);
    setError(null);
    setResponse(null);
    try {
      const res = await fetch('/api/Dashboard/Followers/Follows', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          path: 'follow',
          followingId: userid, // <-- must match backend expectation and FollowerUser interface
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to follow user');
      }
      setResponse(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Unknown error');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { follow, loading, error, response };
} 