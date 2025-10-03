import { useState } from 'react';
import { mutate } from 'swr';

export interface UpdatePostRequest {
  id: string;
  uploadimage: {
    image: string; // base64 or url of new image
  };
  image: {
    description: string;
    price: string;
    image: string[]; // existing images
    status: string;
  };
}

export interface UpdatePostResponse {
  success: boolean;
  message: string;
  [key: string]: any;
}

export function usePostUpdatePost(mutateKey: string = '/api/Dashboard/MyPost') {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<UpdatePostResponse | null>(null);

  const updatePost = async (body: UpdatePostRequest) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch('/api/Dashboard/MyPost/PostUpdatePost', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'Failed to update post');
        setResult(data);
      } else {
        setResult(data);
        // Invalidate/revalidate the SWR cache for the post list
        mutate(mutateKey);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update post');
    } finally {
      setLoading(false);
    }
  };

  return { updatePost, loading, error, result };
} 