// import { NextResponse } from 'next/server';

// export async function POST(request: Request) {
//   try {
//     const data = await request.json();
    
//     const response = await fetch('http://192.168.100.195:8007/v2/auth/resend/', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': 'Bearer 66dd8900b847f6d9246e2634'
//       },
//       body: JSON.stringify(data)
//     });

//     if (!response.ok) {
//       return NextResponse.json(
//         { error: 'Failed to resend code' },
//         { status: response.status }
//       );
//     }
    
//     const responseData = await response.json().catch(() => ({
//       message: 'Invalid response from server'
//     }));

//     return NextResponse.json(responseData);
    
//   } catch (error) {
//     return NextResponse.json(
//       { error: 'Internal server error' },
//       { status: 500 }
//     );
//   }
// }
