import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET(request: Request) {
  try {
    const apiAuthToken = process.env.NEXT_PUBLIC_API_AUTH_TOKEN;
    const baseUrl = process.env.NEXT_PUBLIC_SIMILAR_ADS_API_URL;
    
    if (!baseUrl) {
      return NextResponse.json(
        { error: 'Similar Ads API URL is not configured' },
        { status: 500 }
      );
    }
    
    if (!apiAuthToken) {
      return NextResponse.json(
        { error: 'Authorization token is missing' },
        { status: 500 }
      );
    }

    // Extract query parameters
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name'); // e.g., "Cars"
    const location = searchParams.get('location') || 'Ghana'; // default to Ghana

    if (!name) {
      return NextResponse.json(
        { error: 'Missing required query parameter: name' },
        { status: 400 }
      );
    }
    
    // Replace placeholders in base URL
    const apiUrl = baseUrl
      .replace('{name}', encodeURIComponent(name))
      .replace('{location}', encodeURIComponent(location));

    const response = await axios({
      method: 'GET',
      url: apiUrl,
      headers: {
        Authorization: `Bearer ${apiAuthToken}`,
      },
      maxBodyLength: Infinity,
    });
    
    return NextResponse.json(response.data, { status: 200 });
  } catch (error: unknown) {
    console.error('Error fetching similar ads:', error);

    if (axios.isAxiosError(error)) {
      if (error.response) {
        return NextResponse.json(
          { error: error.response.data?.message || 'Error from external API' },
          { status: error.response.status }
        );
      } else if (error.request) {
        return NextResponse.json(
          { error: 'No response received from server' },
          { status: 503 }
        );
      } else {
        return NextResponse.json(
          { error: 'Error setting up request' },
          { status: 500 }
        );
      }
    } else {
      return NextResponse.json(
        { error: 'An unknown error occurred' },
        { status: 500 }
      );
    }
  }
}