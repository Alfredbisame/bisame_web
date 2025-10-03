import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

// Define interfaces for better type safety
interface ApiErrorResponse {
  message?: string;
  error?: string;
  details?: unknown;
}

export async function GET(request: NextRequest) {
  try {
    // Extract search parameters from URL
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name');
    const location = searchParams.get('location') || 'Ghana'; // Default to Ghana

    // Validate required parameters
    if (!name || name.trim() === '') {
      return NextResponse.json(
        { 
          error: 'Search keyword is required',
          message: 'Please provide a search term in the "name" parameter'
        },
        { status: 400 }
      );
    }

    // Get environment variables
    const apiAuthToken = process.env.NEXT_PUBLIC_API_AUTH_TOKEN;
    const searchApiUrlTemplate = process.env.NEXT_PUBLIC_SEARCH_API_URL;

    // Validate environment variables
    if (!apiAuthToken) {
      console.error('Missing API auth token');
      return NextResponse.json(
        { error: 'Server configuration error: Missing authentication token' },
        { status: 500 }
      );
    }
    
    if (!searchApiUrlTemplate) {
      console.error('Missing search API URL template');
      return NextResponse.json(
        { error: 'Server configuration error: Missing search API URL' },
        { status: 500 }
      );
    }

    // Sanitize and encode parameters
    const encodedName = encodeURIComponent(name.trim());
    const encodedLocation = encodeURIComponent(location.trim());

    // Replace placeholders in the URL template
    const searchApiUrl = searchApiUrlTemplate
      .replace('{name}', encodedName)
      .replace('{location}', encodedLocation);

    console.log(`Making search request to: ${searchApiUrl}`);

    // Make API request with timeout and proper headers
    const response = await axios({
      method: 'GET',
      url: searchApiUrl,
      headers: {
        'Authorization': `Bearer ${apiAuthToken}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      timeout: 30000, // 30 seconds timeout
      maxBodyLength: Infinity,
      validateStatus: (status) => status < 500 // Don't throw for 4xx errors
    });

    // Handle different response status codes
    if (response.status === 200) {
      return NextResponse.json(response.data, { status: 200 });
    } else if (response.status === 404) {
      return NextResponse.json(
        { 
          error: 'No results found',
          message: `No search results found for "${name}" in ${location}`,
          searchTerm: name,
          location: location
        },
        { status: 404 }
      );
    } else if (response.status >= 400 && response.status < 500) {
      const errorData: ApiErrorResponse = response.data || {};
      return NextResponse.json(
        { 
          error: errorData.message || 'Invalid request',
          details: errorData.details || 'Please check your search parameters'
        },
        { status: response.status }
      );
    }

  } catch (error: unknown) {
    console.error('Error fetching search data:', error);

    // Axios error handling
    if (typeof error === 'object' && error !== null) {
      // Timeout
      if ('code' in error && ((error as { code: string }).code === 'ECONNABORTED')) {
        return NextResponse.json(
          {
            error: 'Request timeout',
            message: 'The search request took too long to complete. Please try again.'
          },
          { status: 408 }
        );
      }
      // DNS/connection errors
      if ('code' in error && (((error as { code: string }).code === 'ENOTFOUND') || ((error as { code: string }).code === 'ECONNREFUSED'))) {
        return NextResponse.json(
          {
            error: 'Service unavailable',
            message: 'Unable to connect to search service. Please try again later.'
          },
          { status: 503 }
        );
      }
      // Response error
      if ('response' in error && (error as { response: { data: ApiErrorResponse; status: number } }).response) {
        const errorData: ApiErrorResponse = (error as { response: { data: ApiErrorResponse; status: number } }).response.data || {};
        const statusCode = (error as { response: { data: ApiErrorResponse; status: number } }).response.status;
        console.error(`API Error Response (${statusCode}):`, errorData);
        return NextResponse.json(
          {
            error: errorData.message || errorData.error || 'Error from search service',
            statusCode: statusCode,
            details: errorData.details || 'An error occurred while processing your search'
          },
          { status: statusCode >= 500 ? 502 : statusCode }
        );
      }
      // No response
      if ('request' in error && (error as { request: unknown }).request) {
        console.error('No response received:', (error as { request: unknown }).request);
        return NextResponse.json(
          {
            error: 'No response from server',
            message: 'The search service is not responding. Please try again later.'
          },
          { status: 503 }
        );
      }
      // Setup error
      if ('message' in error && typeof (error as { message: string }).message === 'string') {
        console.error('Request setup error:', (error as { message: string }).message);
        return NextResponse.json(
          {
            error: 'Internal server error',
            message: 'An unexpected error occurred while processing your search'
          },
          { status: 500 }
        );
      }
    }
    // Fallback
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: 'An unexpected error occurred while processing your search'
      },
      { status: 500 }
    );
  }
}

// Optional: Add POST method for more complex search queries
// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json();
//     const { name, location = 'Ghana', filters } = body;

//     if (!name || name.trim() === '') {
//       return NextResponse.json(
//         { 
//           error: 'Search keyword is required',
//           message: 'Please provide a search term in the request body'
//         },
//         { status: 400 }
//       );
//     }

//     // You can extend this to handle more complex search with filters
//     // For now, redirect to GET method
//     const searchParams = new URLSearchParams({
//       name: name.trim(),
//       location: location.trim()
//     });

//     const getRequest = new NextRequest(
//       `${request.nextUrl.origin}${request.nextUrl.pathname}?${searchParams}`,
//       { method: 'GET' }
//     );

//     return GET(getRequest);

//   } catch (error) {
//     console.error('Error parsing request body:', error);
//     return NextResponse.json(
//       { 
//         error: 'Invalid request body',
//         message: 'Please provide valid JSON in the request body'
//       },
//       { status: 400 }
//     );
//   }
// }
