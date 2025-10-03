import { useState } from 'react';
import { mutate } from 'swr';
import useSWRMutation from 'swr/mutation';

interface StatusChangeResult {
  success: boolean;
  message?: string;
  error?: any;
}

async function postStatusChange(url: string, { arg }: { arg: { pageid: string; status: string } }) {
  // Normalize status spelling
  let normalizedStatus: string;
  if (arg.status.toLowerCase() === 'closed') {
    normalizedStatus = 'closed';
  } else if (arg.status.toLowerCase() === 'active') {
    normalizedStatus = 'Active';
  } else {
    normalizedStatus = arg.status;
  }
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      pageid: arg.pageid,
      data: { status: normalizedStatus },
    }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to update status');
  }
  return data;
}

export function useMyPostDataStatus() {
  const [result, setResult] = useState<StatusChangeResult | null>(null);
  const {
    trigger,
    isMutating: loading,
    error,
  } = useSWRMutation('/api/Dashboard/MyPost/CloseActive', postStatusChange, {
    onSuccess: (data) => {
      setResult({ success: true, message: data.message });
      mutate('/api/Dashboard/MyPost');
    },
    onError: (err: any) => {
      setResult({ success: false, message: err.message, error: err });
    },
  });

  const changeStatus = async (pageid: string, status: string) => {
    setResult(null);
    try {
      await trigger({ pageid, status });
    } catch (err) {
      // error is handled in onError
    }
  };

  return { changeStatus, loading, error: error ? error.message : null, result };
} 