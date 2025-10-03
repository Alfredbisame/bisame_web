import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET() {
  try {
    const apiAuthToken = process.env.NEXT_PUBLIC_API_AUTH_TOKEN;
    const categoryApiUrl = process.env.NEXT_PUBLIC_CATEGORY_API_URL;

    if (!apiAuthToken || !categoryApiUrl) {
      console.error('Missing required environment variables');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    const response = await axios({
      method: 'GET',
      url: categoryApiUrl,
      headers: {
        'Authorization': `Bearer ${apiAuthToken}`,
        'Content-Type': 'application/json'
      },
      maxBodyLength: Infinity,
      timeout: 10000 // 10 second timeout
    });

    // Validate response data
    if (!response.data) {
      return NextResponse.json(
        { error: 'Invalid response data received' },
        { status: 500 }
      );
    }

    return NextResponse.json(response.data, { status: 200 });
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        {
          success: false,
          message: error.response?.data?.message || 'Failed to fetch buysell category data.',
          error: error.response?.data || error.message,
        },
        { status: error.response?.status || 500 }
      );
    }
    let errorMessage = 'Unknown error';
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    return NextResponse.json(
      { success: false, message: 'Server error', error: errorMessage },
      { status: 500 }
    );
  }
}
