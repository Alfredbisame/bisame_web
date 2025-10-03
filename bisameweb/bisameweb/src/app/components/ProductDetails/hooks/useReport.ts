import useSWRMutation from 'swr/mutation';

interface ReportResponse {
  success?: boolean;
  error?: string;
  [key: string]: any;
}

async function sendReport(
  url: string,
  { arg }: { arg: { title: string; discription: string } }
): Promise<ReportResponse> {
  // Get product id from localStorage
  const id = typeof window !== 'undefined' ? localStorage.getItem('selectedProductId') : null;
  if (!id) {
    return { error: 'No product selected.' };
  }
  const body = { id, title: arg.title, discription: arg.discription };
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  const result = await res.json();
  if (!res.ok) {
    return { error: result.error || 'Failed to report seller.' };
  }
  return result;
}

export function useReport() {
  const { trigger, isMutating: loading, data, error } = useSWRMutation(
    '/api/ReportSeller',
    sendReport
  );

  // reportSeller takes (title, discription)
  const reportSeller = async (title: string, discription: string) => {
    return await trigger({ title, discription });
  };

  return {
    reportSeller,
    loading,
    error: error ? (error as Error).message : undefined,
    data,
  };
} 