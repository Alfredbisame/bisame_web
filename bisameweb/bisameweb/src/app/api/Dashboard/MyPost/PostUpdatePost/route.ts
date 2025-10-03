import { NextResponse } from 'next/server';
import axios, { AxiosError } from 'axios';
import { getAuthToken } from '@/app/utils/auth';

interface ApiError {
  message: string;
}

export async function POST(request: Request) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_MY_POST_UPDATE_POST_API_URL;
    if (!apiUrl) {
      console.error('API URL not configured');
      return NextResponse.json(
        { success: false, message: 'MyPost Update Post API URL not configured.' },
        { status: 500 }
      );
    }

    const token = getAuthToken(request);
    if (!token) {
      console.error('No auth token found');
      return NextResponse.json(
        { success: false, message: 'Not authenticated.' },
        { status: 401 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch (err) {
      console.error('Failed to parse request body as JSON:', err);
      return NextResponse.json(
        { success: false, message: 'Invalid JSON in request body', error: String(err) },
        { status: 400 }
      );
    }

    console.log('Forwarding update post request:', { apiUrl, body });

    try {
      const response = await axios.post(apiUrl, body, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        timeout: 10000,
      });
      console.log('External API response:', response.status, response.data);
      return NextResponse.json(response.data, { status: 200 });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error('External API error:', error.response?.status, error.response?.data || error.message);
        return NextResponse.json(
          {
            success: false,
            message: error.response?.data?.message || 'Failed to update post.',
            error: error.response?.data || error.message,
            status: error.response?.status,
          },
          { status: error.response?.status || 500 }
        );
      }
      console.error('Unknown error during axios post:', error);
      return NextResponse.json(
        { success: false, message: 'Unknown error during post', error: String(error) },
        { status: 500 }
      );
    }
  } catch (error: unknown) {
    console.error('Server error in update post route:', error);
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
