import { useCallback, useMemo, useState, useEffect } from 'react';
import { useSavedData } from '../../SavedProducts/useSavedData';
import useSWRMutation from 'swr/mutation';
import toast from 'react-hot-toast';

const SAVE_ICON_API = '/api/SaveIcon';

async function saveIconFetcher(
  url: string,
  { arg }: { arg: { path: 'save' | 'delete'; id: string } }
) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(arg),
  });
  const data = await res.json();
  if (!res.ok || data.success === false) {
    throw new Error(data.message || 'Failed to update saved state.');
  }
  return data;
}

export function useSave() {
  const { data, loading: loadingSavedData, error } = useSavedData();
  const id = typeof window !== 'undefined' ? localStorage.getItem('selectedProductId') || '' : '';

  // Local state for isSaved based on localStorage
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedProductId = localStorage.getItem('savedProductId');
      setIsSaved(savedProductId === id && !!id);
    }
  }, [id]);

  const { trigger, isMutating } = useSWRMutation(SAVE_ICON_API, saveIconFetcher);
  const [lastSaveError, setLastSaveError] = useState<string | null>(null);

  const toggleSave = useCallback(async () => {
    if (!id) return;
    const savedProductId = typeof window !== 'undefined' ? localStorage.getItem('savedProductId') : null;
    // If the id matches the saved one, delete instead of save
    const path = savedProductId === id ? 'delete' : 'save';
    try {
      await trigger({ path, id });
      const { mutate } = await import('swr');
      mutate('/api/Dashboard/Saved');
      if (path === 'save') {
        localStorage.setItem('savedProductId', id);
        setIsSaved(true);
        toast.success('Added to saved items.');
      } else {
        localStorage.removeItem('savedProductId');
        setIsSaved(false);
        toast.success('Removed from saved items.');
      }
      setLastSaveError(null);
    } catch (err: any) {
      setLastSaveError(err.message || 'Network error. Please try again.');
      toast.error(err.message || 'Network error. Please try again.');
    }
  }, [id, trigger]);

  return {
    isSaved,
    toggleSave,
    loading: isMutating || loadingSavedData,
    error,
    lastSaveError,
  };
}

