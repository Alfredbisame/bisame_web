import { useState } from "react";
import axios from "axios";
import useSWRMutation from "swr/mutation";
import { toast } from "react-hot-toast";

interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
    status?: number;
  };
  request?: unknown;
  message?: string;
}

interface LoginResponse {
  token: string;
  userid?: string;
  success: boolean;
  message: string;
  [key: string]: unknown;
}

interface LoginRequest {
  phone: string;
  password: string;
}

// Function to handle login API call using the external route
async function loginUser(url: string, { arg }: { arg: LoginRequest }) {
  return axios.post('/api/auth/login', arg, {
    headers: {
      'Content-Type': 'application/json'
    }
  }).then((res) => res.data);
}

export const useSignInForm = (onLoginSuccess?: () => void) => {
  const [phoneNumber, setPhoneNumber] = useState<string | undefined>(undefined);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  // SWR Mutation for handling login API call
  const { trigger, isMutating } = useSWRMutation('/api/auth/login', loginUser, {
    onSuccess: (data: LoginResponse) => {
      // Store token in localStorage if present
      if (data.token) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('authToken', data.token);
        }
      }
      
      // Store user ID in localStorage if present
      if (data.userid) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('userId', data.userid);
        }
      }
      
      // Always show frontend success message
      toast.success("Successfully logged in! Welcome back.");
      
      // Dispatch custom event to notify other components
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('loginSuccess'));
      }
      
      // Call the callback to notify parent components
      if (onLoginSuccess) {
        onLoginSuccess();
      }
      
      // Navigate to homepage after successful login with page refresh
      window.location.href = "/";
    },
    onError: (error: unknown) => {
      console.error('Login Error:', error);
      
      if (axios.isAxiosError(error)) {
        const apiError = error as ApiError;
        if (apiError.response) {
          const errorMessage = apiError.response.data?.message || "An unexpected error occurred.";
          toast.error(errorMessage);
        } else if (apiError.request) {
          toast.error("Unable to connect to the server. Please check your internet connection.");
        } else {
          toast.error("An error occurred while processing your request.");
        }
      } else {
        toast.error("An unexpected error occurred. Please try again later.");
      }
    },
  });
    
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
 
    if (!phoneNumber) {
      toast.error("Please enter a valid phone number.");
      return;
    }
     
    if (!password.trim()) {
      toast.error("Please enter your password.");
      return;
    }
     
    const formattedPhone = phoneNumber.replace(/\s+/g, "").replace(/[+()-]/g, "");
     
    if (formattedPhone.length < 10) {
      toast.error("Please enter a valid 10-digit phone number.");
      return;
    }
     
    await trigger({
      phone: formattedPhone,
      password: password,
    });
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return {
    // State
    phoneNumber,
    setPhoneNumber,
    password,
    setPassword,
    showPassword,
    
    // Actions
    handleSubmit,
    togglePasswordVisibility,
    
    // SWR state
    isMutating,
  };
}; 