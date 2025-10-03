import { NextResponse } from 'next/server';
import axios from 'axios';

interface ApiError {
  message: string;
}

interface RequestBody {
  userid: string;
  code: string;
}

export async function POST(request: Request) {
  try {
    console.log('Received request at /api/auth/verify');
    
    // Log the raw request
    const requestText = await request.text();
    console.log('Raw request body:', requestText);
    
    // Parse the request body
    let body: RequestBody;
    try {
      body = JSON.parse(requestText);
    } catch (e) {
      console.error('Failed to parse request body as JSON:', e);
      return NextResponse.json({
        success: false,
        message: 'Invalid JSON in request body',
      }, { status: 400 });
    }
    
    console.log('Parsed request body:', body);
    
    const { userid, code } = body;
    
    // Validate required fields
    if (!userid) {
      console.error('Missing userid in request');
      return NextResponse.json({
        success: false,
        message: 'Missing required field: userid',
      }, { status: 400 });
    }
    
    if (!code) {
      console.error('Missing code in request');
      return NextResponse.json({
        success: false,
        message: 'Missing required field: code',
      }, { status: 400 });
    }
    
    const apiUrl = process.env.NEXT_PUBLIC_VERIFY_API_URL;
    
    if (!apiUrl) {
      console.error('NEXT_PUBLIC_VERIFY_API_URL is not defined');
      return NextResponse.json({
        success: false,
        message: 'Server configuration error: Missing API URL',
      }, { status: 500 });
    }
    
    console.log('Verification API URL:', apiUrl);
    
    const requestData = { 
      userid, 
      code, 
      type: "verfy" 
    };
    
    console.log('Sending request to external API:', requestData);

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN || ''}`,
      'Accept': 'application/json'
    };
    
    console.log('Request headers:', headers);
   
    // Add the type field here
    const response = await axios({
      method: 'POST',
      url: apiUrl,
      headers,
      data: requestData
    });
   
    console.log('External API Response:', {
      status: response.status,
      data: response.data
    });

    return NextResponse.json({
      success: true,
      message: 'Verification successful',
      data: response.data
    });

  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        {
          success: false,
          message: error.response?.data?.message || 'Failed to verify account.',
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
