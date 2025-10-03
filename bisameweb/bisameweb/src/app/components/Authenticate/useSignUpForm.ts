import useSWRMutation from "swr/mutation";
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

// Import utilities and custom hooks
import { generateUrlSafeRandomString } from './stringUtils';
import { validateSignUpForm, type FormData } from './validationUtils';
import { useFormState } from './useFormState';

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


export const useSignUpForm = () => {
  const router = useRouter();
  
  // Use the custom form state hook
  const formState = useFormState();

  // SWR Mutation for Form Submission
  const { trigger, isMutating, error } = useSWRMutation(
    "/api/auth/register",
    async (_, { arg }: { arg: RegisterRequestBody }) => {
      try {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(arg),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Registration failed");
        }

        const responseData = await response.json();
        console.log('Frontend received response:', responseData);
        
        // Validate response structure
        if (!responseData) {
          throw new Error("Invalid response from server");
        }
        
        return responseData;
      } catch (error: unknown) {
        if (error instanceof Error) {
          throw error;
        }
        throw new Error("An unexpected error occurred");
      }
    },
    {
      onSuccess: (data) => {
        console.log("Registration successful:", data);
        
        if (!formState.showVerificationModal) {
          toast.success("Registration successful!");
        }
         
        // Store userId in localStorage with null checking
        if (data && data.userid) {
          localStorage.setItem('userId', data.userid);
        } else {
          console.warn("No userid found in response data:", data);
          // Store a fallback identifier if userid is not available
          localStorage.setItem('userId', 'pending_verification');
        }

        // Generate a URL-safe random string for navigation
        const randomString = generateUrlSafeRandomString(32);
        
        // Reset form using the custom hook method
        formState.resetForm();
        
        // Navigate after successful registration
        router.push(`/userVerification?token=${randomString}`);
      },
      onError: (err: Error) => {
        console.error("Registration failed:", err.message);
        console.error("Full error object:", err);
        
        if (!formState.showVerificationModal) {
          toast.error(`Registration failed: ${err.message}`);
        }
      },
    }
  );

  /**
   * Handles form submission with validation
   */
  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    
    // Create form data object for validation
    const formData: FormData = {
      firstName: formState.firstName,
      lastName: formState.lastName,
      phoneNumber: formState.phoneNumber || '',
      email: formState.email,
      password: formState.password,
      confirmPassword: formState.confirmPassword,
      termsAccepted: formState.termsAccepted,
    };

    // Validate form data
    const validation = validateSignUpForm(formData);
    
    if (!validation.isValid) {
      // Show first error message
      toast.error(validation.errors[0]);
      return;
    }

    // Create request body
    const requestBody: RegisterRequestBody = {
      first: formState.firstName,
      last: formState.lastName,
      phone: formState.phoneNumber!,
      email: formState.email || "",
      password: formState.password,
      refecode: formState.referralCode,
      countryname: "Ghana",
      countryiso2: "GH",
      countrycode: "+233",
      choose: formState.hearAboutUs,
      type: "",
    };

    // Show verification modal
    formState.setVerificationModal(true, requestBody);
  }, [formState]);

  /**
   * Handles verification method selection
   */
  const handleVerificationMethod = useCallback(async (method: 'whatsapp' | 'sms') => {
    if (!formState.verificationData) {
      toast.error("Verification data not found. Please try again.");
      return;
    }

    const finalRequestBody = {
      ...formState.verificationData,
      type: method
    };
    
    try {
      // Show loading toast
      const loadingToast = toast.loading(`Sending verification via ${method.toUpperCase()}...`);
      
      // Trigger the registration
      await trigger(finalRequestBody);
      
      // Dismiss loading toast and show success
      toast.dismiss(loadingToast);
      toast.success(`Verification sent successfully via ${method.toUpperCase()}!`);
      
      // Close modal only on success
      formState.setVerificationModal(false);
      
    } catch (error) {
      // Dismiss loading toast on error
      toast.dismiss();
      
      // Handle specific error cases
      let errorMessage = "Failed to send verification. Please try again.";
      
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      
      // Show error toast
      toast.error(errorMessage);

    }
  }, [formState, trigger]);

  /**
   * Handles closing the verification modal
   */
  const closeVerificationModal = useCallback(() => {
    formState.setVerificationModal(false);
  }, [formState]);

  return {
    // Form state (destructured from the custom hook)
    ...formState,
    
    // Actions
    handleSubmit,
    handleVerificationMethod,
    closeVerificationModal,
    
    // SWR state
    isMutating,
    error,
    
    // Additional state for modal
    isVerificationLoading: isMutating,
  };
}; 