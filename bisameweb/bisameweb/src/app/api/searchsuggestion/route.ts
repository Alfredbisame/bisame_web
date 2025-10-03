import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

const SEARCH_SUGGESTIONS_API_URL = process.env.NEXT_PUBLIC_SEARCH_SUGGESTIONS_API_URL;
const API_AUTH_TOKEN = process.env.NEXT_PUBLIC_API_AUTH_TOKEN;

interface SuggestionItem {
  name: string;
  [key: string]: unknown;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    
    if (!query || query.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'Query parameter is required' },
        { status: 400 }
      );
    }
    
    if (!SEARCH_SUGGESTIONS_API_URL || !API_AUTH_TOKEN) {
      console.error('Missing environment variables');
      return NextResponse.json(
        { success: false, message: 'Search service is not configured' },
        { status: 500 }
      );
    }

    const response = await axios.get(SEARCH_SUGGESTIONS_API_URL, {
      params: { q: query.trim() },
      headers: {
        'Authorization': `Bearer ${API_AUTH_TOKEN}`,
        'User-Agent': 'Bisame-Web-Client/1.0',
      },
      timeout: 8000,
    });
    
    // Filter suggestions to only those that start with the query (case-insensitive)
    const trimmedQuery = query.trim().toLowerCase();
    const filteredSuggestions = response.data.filter((item: SuggestionItem) =>
      typeof item.name === 'string' && item.name.trim().toLowerCase().startsWith(trimmedQuery)
    ).map((item: SuggestionItem) => ({
      ...item,
      name: item.name.trim(),
    }));

    return NextResponse.json({
      success: true,
      suggestions: filteredSuggestions,
      query: query.trim(),
      count: filteredSuggestions.length,
    });
  
  } catch (error: unknown) {
    let message = 'Internal server error';
    let status = 500;
    if (typeof error === 'object' && error !== null) {
      // Axios error
      if ('code' in error && (error as any).code === 'ECONNABORTED') {
        message = 'Request timeout - please try again';
        status = 408;
      } else if ('response' in error && (error as any).response) {
        const { status: respStatus, data } = (error as any).response;
        message = data?.message || 'Failed to fetch suggestions';
        status = respStatus >= 500 ? 503 : respStatus;
      } else if ('request' in error && (error as any).request) {
        message = 'Unable to reach suggestions service';
        status = 503;
      } else if ('message' in error && typeof (error as any).message === 'string') {
        message = (error as any).message;
      }
    }
    console.error('Search suggestions error:', message);
    return NextResponse.json(
      { success: false, message },
      { status }
    );
  }
}

// import { NextRequest, NextResponse } from 'next/server';
// import axios from 'axios';

// const SEARCH_SUGGESTIONS_API_URL = process.env.NEXT_PUBLIC_SEARCH_SUGGESTIONS_API_URL;
// const API_AUTH_TOKEN = process.env.NEXT_PUBLIC_API_AUTH_TOKEN;

// export async function GET(request: NextRequest) {
//   try {
//     const { searchParams } = new URL(request.url);
//     const query = searchParams.get('q');
    
//     if (!query || query.trim().length === 0) {
//       return NextResponse.json(
//         { success: false, message: 'Query parameter is required' },
//         { status: 400 }
//       );
//     }
    
//     if (!SEARCH_SUGGESTIONS_API_URL || !API_AUTH_TOKEN) {
//       console.error('Missing environment variables');
//       return NextResponse.json(
//         { success: false, message: 'Search service is not configured' },
//         { status: 500 }
//       );
//     }
    
//     const response = await axios.get(SEARCH_SUGGESTIONS_API_URL, {
//       params: { q: query.trim() },
//       headers: {
//         'Authorization': `Bearer ${API_AUTH_TOKEN}`,
//         'User-Agent': 'Bisame-Web-Client/1.0',
//       },
//       timeout: 8000,
//     });
    
//     return NextResponse.json({
//       success: true,
//       suggestions: response.data.map((item: any) => ({
//         ...item,
//         name: item.name.trim(),
//       })),
//       query: query.trim(),
//       count: response.data.length,
//     });
  
//   } catch (error: any) {
//     console.error('Search suggestions error:', error.message);
    
//     if (error.code === 'ECONNABORTED') {
//       return NextResponse.json(
//         { success: false, message: 'Request timeout - please try again' },
//         { status: 408 }
//       );
//     }
    
//     if (error.response) {
//       const { status, data } = error.response;
//       return NextResponse.json(
//         { success: false, message: data.message || 'Failed to fetch suggestions' },
//         { status: status >= 500 ? 503 : status }
//       );
//     }
    
//     if (error.request) {
//       return NextResponse.json(
//         { success: false, message: 'Unable to reach suggestions service' },
//         { status: 503 }
//       );
//     }
    
//     return NextResponse.json(
//       { success: false, message: 'Internal server error' },
//       { status: 500 }
//     );
//   }
// }

// export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse>> {
//   try {
//     const body = await request.json();
//     const { query, filters } = body;

//     // Validate query
//     if (!query || query.trim().length < 2) {
//       return NextResponse.json({
//         success: false,
//         message: 'Query parameter must be at least 2 characters',
//       }, { status: 400 });
//     }

//     // Validate environment variables
//     if (!SEARCH_SUGGESTIONS_API_URL || !API_AUTH_TOKEN) {
//       console.error('Missing required environment variables');
//       return NextResponse.json({
//         success: false,
//         message: 'Search service is not configured',
//       }, { status: 500 });
//     }

//     // Make external POST request
//     const response = await axios.post(
//       SEARCH_SUGGESTIONS_API_URL,
//       {
//         q: query.trim(),
//         filters: filters || {},
//       },
//       {
//         headers: {
//           'Authorization': `Bearer ${API_AUTH_TOKEN}`,
//           'Content-Type': 'application/json',
//           'Accept': 'application/json',
//           'User-Agent': 'Bisame-Web-Client/1.0',
//         },
//         timeout: 8000,
//       }
//     );

//     // Process suggestions
//     let suggestions: SuggestionItem[] = [];

//     if (Array.isArray(response.data)) {
//       suggestions = response.data;
//     } else if (response.data?.data && Array.isArray(response.data.data)) {
//       suggestions = response.data.data;
//     }

//     // Ensure suggestions conform to SuggestionItem[]
//     const suggestionItems: SuggestionItem[] = suggestions.map((item) => ({
//       id: item._id?.$oid || item.id,
//       name: item.name,
//       _id: item._id,
//     }));

//     return NextResponse.json({
//       success: true,
//       suggestions: suggestionItems,
//       query: query.trim(),
//       count: suggestionItems.length,
//     });
  
//   } catch (error: any) {
//     console.error('Error processing POST search suggestions:', error);

//     if (error.code === 'ECONNABORTED') {
//       return NextResponse.json({
//         success: false,
//         message: 'Request timeout - suggestions service is slow',
//       }, { status: 408 });
//     }

//     if (error.response) {
//       const { status, data } = error.response;
//       const message = data?.message || 'Failed to process search suggestions';
//       return NextResponse.json({ success: false, message }, { status: status >= 500 ? 503 : status });
//     }

//     if (error.request) {
//       return NextResponse.json({
//         success: false,
//         message: 'Unable to connect to suggestions service',
//       }, { status: 503 });
//     }

//     return NextResponse.json({
//       success: false,
//       message: 'Internal server error',
//     }, { status: 500 });
//   }
// }

