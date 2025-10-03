import { useState, useEffect, useCallback } from "react";
import useSWRMutation from "swr/mutation";
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface VerificationRequest {
  userid: string;
  code: string;
}

interface ResendRequest {
  userid: string;
  type: string;
}

interface VerificationResponse {
  success: boolean;
  message: string;
  [key: string]: unknown;
}

// Function to handle verification API call
async function verifyUser(url: string, { arg }: { arg: VerificationRequest }): Promise<VerificationResponse> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(arg),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Verification failed");
  }

  const responseData = await response.json();
  
  if (!responseData) {
    throw new Error("Invalid response from server");
  }
  
  return responseData;
}

// Function to handle resend API call
async function resendCode(url: string, { arg }: { arg: ResendRequest }): Promise<VerificationResponse> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(arg),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to resend code");
  }

  const responseData = await response.json();
  
  if (!responseData) {
    throw new Error("Invalid response from server");
  }
  
  return responseData;
}

export const useVerificationForm = () => {
  const [verificationCode, setVerificationCode] = useState<string[]>(Array(5).fill(""));
  const [userId, setUserId] = useState<string>("");
  const router = useRouter();

  // Get userId from localStorage on mount
  useEffect(() => {
    const storedUserId = window.localStorage.getItem('userId');
    if (storedUserId) {
      setUserId(storedUserId);
    }
  }, []);

  // SWR Mutation for verification
  const { trigger: verifyTrigger, isMutating: isVerifying } = useSWRMutation(
    "/api/auth/verify",
    verifyUser,
    {
      onSuccess: (data: VerificationResponse) => {
        console.log("Verification successful:", data);
        toast.success(data.message || "Account verified successfully!");
        router.push('/');
      },
      onError: (error: Error) => {
        console.error("Verification failed:", error.message);
        toast.error(`Verification failed: ${error.message}`);
      },
    }
  );

  // SWR Mutation for resend code
  const { trigger: resendTrigger, isMutating: isResending } = useSWRMutation(
    "/api/auth/resend",
    resendCode,
    {
      onSuccess: (data: VerificationResponse) => {
        console.log("Resend successful:", data);
        toast.success(data.message || "Verification code resent successfully!");
      },
      onError: (error: Error) => {
        console.error("Resend failed:", error.message);
        toast.error(`Failed to resend code: ${error.message}`);
      },
    }
  );

  // Handle verification code input changes
  const handleCodeChange = useCallback((index: number, value: string) => {
    if (value.length > 1) return;
    
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
  }, [verificationCode]);

  // Handle form submission
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userId) {
      toast.error("User ID not found. Please try again.");
      return;
    }

    const code = verificationCode.join("");
    if (code.length !== 5) {
      toast.error("Please enter the complete 5-digit verification code.");
      return;
    }

    try {
      await verifyTrigger({
        userid: userId,
        code: code
      });
    } catch (error) {
      // Error is handled by SWR onError
      console.error("Verification error:", error);
    }
  }, [userId, verificationCode, verifyTrigger]);

  // Handle resend code
  const handleResendCode = useCallback(async () => {
    if (!userId) {
      toast.error("User ID not found. Please try again.");
      return;
    }

    try {
      await resendTrigger({
        userid: userId,
        type: "resend"
      });
    } catch (error) {
      // Error is handled by SWR onError
      console.error("Resend error:", error);
    }
  }, [userId, resendTrigger]);

  // Reset verification code
  const resetCode = useCallback(() => {
    setVerificationCode(Array(5).fill(""));
  }, []);

  return {
    // State
    verificationCode,
    userId,
    
    // Actions
    handleCodeChange,
    handleSubmit,
    handleResendCode,
    resetCode,
    
    // Loading states
    isVerifying,
    isResending,
    isSubmitting: isVerifying || isResending,
  };
}; 