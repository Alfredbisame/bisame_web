import { NextResponse, NextRequest } from 'next/server';
import axios, { AxiosError } from 'axios';

interface ApiError {
  message: string;
}
import { getAuthToken } from '@/app/utils/auth';

export async function GET(request: NextRequest, context: { params: { id: string } }) {
  try {
    // Await context if required (for edge runtime compatibility)
    const params = await context.params;
    const id = params.id;
    // Construct the API URL directly
    const apiUrl = `http://192.168.100.195:8007/v2/dashboard/mypost/update/data/${id}`;
    if (!apiUrl) {
      return NextResponse.json(
        { success: false, message: 'MyPost Update API URL not configured.' },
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

    const response = await axios.get(apiUrl, {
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
          message: error.response?.data?.message || 'Failed to fetch post update data.',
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
