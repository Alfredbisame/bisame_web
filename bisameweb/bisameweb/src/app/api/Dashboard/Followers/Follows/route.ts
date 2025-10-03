import { NextResponse } from 'next/server';
import axios, { AxiosError } from 'axios';
import { getAuthToken } from '@/app/utils/auth';

interface ApiError {
  message: string;
}

export async function POST(request: Request) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_FOLLOWS_API_URL;
    if (!apiUrl) {
      return NextResponse.json(
        { success: false, message: 'Follows API URL not configured.' },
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

    let body;
    try {
      body = await request.json();
    } catch (err) {
      console.error('Invalid JSON in request body:', err);
      return NextResponse.json(
        { success: false, message: 'Invalid JSON in request body', error: String(err) },
        { status: 400 }
      );
    }

    // Log the received body for debugging
    console.log('Received follow request body:', body);

    // Validation: only follow
    const isFollow = body && body.path === 'follow' && body.followingId;
    if (!isFollow) {
      console.error('Validation failed. Body:', body);
      return NextResponse.json(
        { success: false, message: "Missing required field(s) for follow", body },
        { status: 400 }
      );
    }

    const response = await axios.post(apiUrl, body, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });

    // Always return a clear success boolean and message for frontend toast
    return NextResponse.json({
      success: true,
      message: 'Followed successfully!',
      data: response.data,
    }, { status: 200 });
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error('External API error:', error.response?.status, error.response?.data || error.message);
      return NextResponse.json(
        {
          success: false,
          message: error.response?.data?.message || 'Failed to post Follows data.',
          error: error.response?.data || error.message,
        },
        { status: error.response?.status || 500 }
      );
    }
    let errorMessage = 'Unknown error';
    if (typeof error === 'object' && error !== null && 'message' in error && typeof (error as ApiError).message === 'string') {
      errorMessage = (error as ApiError).message;
    }
    console.error('Server error in Follows route:', errorMessage);
    return NextResponse.json(
      { success: false, message: 'Server error', error: errorMessage },
      { status: 500 }
    );
  }
}
