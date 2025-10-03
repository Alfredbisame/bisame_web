import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

interface RegisterRequestBody {
  first: string;
  last: string;
  phone: string;
  email: string;
  password: string;
  refecode: string;
  countryname: string;
  countryiso2: string;
  countrycode: string;
  choose: string;
  type: string;
}

// Axios instance for external API calls
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SIGNUP_API_ENDPOINT,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_AUTH_TOKEN}`,
  },
});

export async function POST(request: NextRequest) {
  try {
    const body: RegisterRequestBody = await request.json();
    
    // Validate required fields
    if (!body.first || !body.last || !body.phone || !body.password) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Make external API request
    const response = await apiClient.post("register/", body);
    
    // Log the response for debugging
    console.log('External API response:', response.data);
    
    // Validate response structure
    if (!response.data) {
      return NextResponse.json(
        { message: "Invalid response from external API" },
        { status: 500 }
      );
    }
    
    return NextResponse.json(response.data, { status: 200 });
  } catch (error: unknown) {
    console.error('Registration API error:', error);
    
    // Handle axios errors
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.message || "Registration failed";
      return NextResponse.json(
        { message: errorMessage },
        { status: error.response?.status || 500 }
      );
    }
    
    // Handle network or other errors
    return NextResponse.json(
      { message: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
