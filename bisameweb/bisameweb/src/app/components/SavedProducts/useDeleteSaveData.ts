import useSWRMutation from 'swr/mutation';

interface DeleteSaveResult {
  success: boolean;
  message: string;
  [key: string]: any;
}

// Accepts either a string (pageid) or an object with pageid and/or id
async function deleteSaveFetcher(
  url: string,
  { arg }: { arg: string | { id?: string; pageid?: string } }
): Promise<DeleteSaveResult> {
  let body: any;
  if (typeof arg === 'object' && arg !== null) {
    if (arg.pageid) {
      body = { pageid: arg.pageid };
    } else if (arg.id) {
      body = { id: arg.id };
    } else {
      body = {};
    }
  } else {
    // If just a string, treat as pageid
    body = { pageid: arg };
  }
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  return data;
}

export function useDeleteSaveData() {
  const {
    trigger: deleteSave,
    isMutating: loading,
    error,
    data: result,
    reset,
  } = useSWRMutation('/api/Dashboard/Saved/DeleteSave', deleteSaveFetcher);

  return {
    deleteSave, // call as deleteSave({ pageid }) or deleteSave(pageid)
    loading,
    error,
    result,
    reset,
  };
} 