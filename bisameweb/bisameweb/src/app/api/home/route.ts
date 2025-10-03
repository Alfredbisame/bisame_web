import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET() {
  try {
    // Removed apiAuthToken
    const homeApiUrl = process.env.NEXT_PUBLIC_HOME_API_URL;
    
    const response = await axios({
      method: 'GET',
      url: homeApiUrl,
      maxBodyLength: Infinity
    });
    
    return NextResponse.json(response.data, { status: 200 });
  } catch (error: unknown) {
    console.error('Error fetching home data:', error);
    
    if (error instanceof Error && axios.isAxiosError(error)) {
      if (error.response) {
        return NextResponse.json(
          { error: error.response.data.message || 'Error from external API' },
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
        { error: 'An unexpected error occurred' },
        { status: 500 }
      );
    }
  }
}


// import { NextResponse } from 'next/server';
// import axios from 'axios';

// export async function GET() {
//   try {
//     const apiAuthToken = process.env.NEXT_PUBLIC_API_AUTH_TOKEN;
//     const homeApiUrl = process.env.NEXT_PUBLIC_HOME_API_URL;
    
//     const response = await axios({
//       method: 'GET',
//       url: homeApiUrl,
//       headers: {
//         'Authorization': `Bearer ${apiAuthToken}`
//       },
//       maxBodyLength: Infinity
//     });
    
//     return NextResponse.json(response.data, { status: 200 });
//   } catch (error: any) {
//     console.error('Error fetching home data:', error);
    
//     if (error.response) {
//       return NextResponse.json(
//         { error: error.response.data.message || 'Error from external API' },
//         { status: error.response.status }
//       );
//     } else if (error.request) {
//       return NextResponse.json(
//         { error: 'No response received from server' },
//         { status: 503 }
//       );
//     } else {
//       return NextResponse.json(
//         { error: 'Error setting up request' },
//         { status: 500 }
//       );
//     }
//   }
// }