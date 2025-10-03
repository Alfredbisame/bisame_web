import { NextResponse } from 'next/server';
import axios, { AxiosError } from 'axios';

interface ApiError {
  message: string;
}
import { getAuthToken } from '@/app/utils/auth';

export async function POST(request: Request) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_MYPOST_STATUS_API_URL;
    if (!apiUrl) {
      return NextResponse.json(
        { success: false, message: 'MyPost Status API URL not configured.' },
        { status: 500 }
      );
    }

    const token = getAuthToken(request);
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Not authenticated.' },
        { status: 401 }
      );
    }

    const body = await request.json();

    const response = await axios.post(apiUrl, body, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });

    return NextResponse.json(response.data, { status: 200 });
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        {
          success: false,
          message: error.response?.data?.message || 'Failed to close or activate post.',
          error: error.response?.data || error.message,
        },
        { status: error.response?.status || 500 }
      );
    }
    let errorMessage = 'Unknown error';
    if (typeof error === 'object' && error !== null && 'message' in error && typeof (error as ApiError).message === 'string') {
      errorMessage = (error as ApiError).message;
    }
    return NextResponse.json(
      { success: false, message: 'Server error', error: errorMessage },
      { status: 500 }
    );
  }
}
