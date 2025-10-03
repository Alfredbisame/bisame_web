import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET() {
  try {
    // Removed apiAuthToken
    const featuredApiUrl = process.env.NEXT_PUBLIC_FEATURED_API_URL;
    
    console.log(`Fetching featured data from: ${featuredApiUrl}`);
    
    const response = await axios({
      method: 'GET',
      url: featuredApiUrl,
      // Removed headers with Authorization
      headers: {
        'Accept': 'application/json'
      },
      timeout: 10000, // 10 second timeout
      maxBodyLength: Infinity
    });
    
    console.log(`Featured API responded with status: ${response.status}`);
    return NextResponse.json(response.data, { status: 200 });
  } catch (error: unknown) {
    console.error('Error fetching featured data:', error);
    
    if (error instanceof Error) {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          console.error(`API responded with status ${error.response.status}: ${JSON.stringify(error.response.data)}`);
          return NextResponse.json(
            { error: error.response.data.message || 'Error from external API' },
            { status: error.response.status }
          );
        } else if (error.request) {
          console.error('No response received from server');
          return NextResponse.json(
            { error: 'No response received from server' },
            { status: 503 }
          );
        } else {
          console.error(`Request setup error: ${error.message}`);
          return NextResponse.json(
            { error: 'Error setting up request' },
            { status: 500 }
          );
        }
      }
    }
  }
}


// import { NextResponse } from 'next/server';
// import axios from 'axios';

// export async function GET() {
//   try {
//     // For server-side API routes, consider using non-NEXT_PUBLIC_ variables
//     const apiAuthToken = process.env.API_AUTH_TOKEN || process.env.NEXT_PUBLIC_API_AUTH_TOKEN;
//     const featuredApiUrl = process.env.FEATURED_API_URL || process.env.NEXT_PUBLIC_FEATURED_API_URL;
    
//     console.log(`Fetching featured data from: ${featuredApiUrl}`);
    
//     const response = await axios({
//       method: 'GET',
//       url: featuredApiUrl,
//       headers: {
//         'Authorization': `Bearer ${apiAuthToken}`,
//         'Accept': 'application/json'
//       },
//       timeout: 10000, // 10 second timeout
//       maxBodyLength: Infinity
//     });
    
//     console.log(`Featured API responded with status: ${response.status}`);
//     return NextResponse.json(response.data, { status: 200 });
//   } catch (error: any) {
//     console.error('Error fetching featured data:', error);
    
//     if (error.response) {
//       console.error(`API responded with status ${error.response.status}: ${JSON.stringify(error.response.data)}`);
//       return NextResponse.json(
//         { error: error.response.data.message || 'Error from external API' },
//         { status: error.response.status }
//       );
//     } else if (error.request) {
//       console.error('No response received from server');
//       return NextResponse.json(
//         { error: 'No response received from server' },
//         { status: 503 }
//       );
//     } else {
//       console.error(`Request setup error: ${error.message}`);
//       return NextResponse.json(
//         { error: 'Error setting up request' },
//         { status: 500 }
//       );
//     }
//   }
// }
