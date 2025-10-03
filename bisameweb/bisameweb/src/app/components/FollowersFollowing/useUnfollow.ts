import { useState } from 'react';

interface UnfollowRequestBody {
  path: string;
  followingId: string;
}

interface UnfollowResponse {
  success: boolean;
  message?: string;
  [key: string]: any;
}

export function useUnfollow() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<UnfollowResponse | null>(null);

  
  const unfollow = async (userid: string) => {
    setLoading(true);
    setError(null);
    setResponse(null);
    try {
      const res = await fetch('/api/Dashboard/Followers/Unfollow', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          path: 'unfollow',
          followingId: userid, 
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to unfollow user');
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

  return { unfollow, loading, error, response };
} 