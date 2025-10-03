"use client";
import { useState } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { FaArrowRight, FaSpinner } from "react-icons/fa";
import Link from "next/link";
import axios from "axios";
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const ForgetPassword: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState<string | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phoneNumber) {
      toast.error("Please enter your phone number");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      console.log("Sending reset code to:", phoneNumber);
      
      const payload = {
        phone: phoneNumber
      };
      
      console.log('Sending forget password request with payload:', payload);
      
      const response = await axios({
        method: 'POST',
        url: '/api/auth/forget',
        headers: {
          'Content-Type': 'application/json'
        },
        data: payload
      });
      
      console.log('Forget Password API Response:', response.data);
      
      if (response.status === 200 && response.data.success) {
        toast.success(response.data.message || "Reset code sent successfully!");
        
        // Store the phone number in localStorage for the verification page
        localStorage.setItem('resetPhone', phoneNumber);
        
        // Redirect to reset verification page
        router.push('/userVerification');
      } else {
        toast.error(response.data.message || "Failed to send reset code");
      }
    } catch (error: unknown) {
      console.error('Forget Password API Error:', error);
      
      if (axios.isAxiosError(error)) {
        if (error.response) {
          if (error.response.status === 503) {
            toast.error('Authentication service is currently unavailable. Please try again later.');
          } else {
            toast.error(`Error: ${error.response.data.message || error.response.data.error || 'Failed to send reset code'}`);
          }
        } else if (error.request) {
          toast.error('Network error - Please check your connection and try again later');
        } else {
          toast.error(`Unexpected error: ${error.message}`);
        }
      } else {
        toast.error(`Unexpected error: ${error as string}`);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-100 flex items-center justify-center py-10">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        {/* Header */}
        <h2 className="text-2xl font-semibold text-center mb-4">Forget Password</h2>
        <p className="text-center text-gray-600 mb-6">
          Enter mobile phone number associated with your Bisame account.
        </p>

        {/* Phone Number Input */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="phone-number">
            Phone number
          </label>
          <PhoneInput
            international
            defaultCountry="GH" // Default country set to Ghana
            value={phoneNumber}
            onChange={setPhoneNumber}
            className="border rounded-sm overflow-hidden w-full h-10 text-lg px-3" 
            placeholder="Enter phone number"
          />
        </div>
        
        {/* Send Code Button */}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || !phoneNumber}
          className="w-full bg-orange-500 text-white py-2 rounded-sm flex items-center justify-center hover:bg-orange-600 transition-colors disabled:bg-orange-300"
        >
          {isSubmitting ? (
            <>
              <FaSpinner className="animate-spin mr-2" />
              SENDING...
            </>
          ) : (
            <>
              SEND CODE
              <FaArrowRight className="ml-2" />
            </>
          )}
        </button>
        
         {/* Account Options */}
         <div className="text-center mt-4">
          <p className="text-gray-600">
            Already have an account?{" "}
            <Link href="/UserAccounts/SignIn" className="text-blue-500 hover:underline">
              Sign In
            </Link>
          </p>
          <p className="text-gray-600">
            Don’t have an account?{" "}
            <Link href="/UserAccounts/SignIn" className="text-blue-500 hover:underline">
              Sign Up
            </Link>
          </p>
        </div>


        {/* Customer Service Link */}
        <p className="text-center text-gray-600 mt-6">
          You may contact{" "}
          <Link href="#" className="text-orange-500 hover:underline">
            Customer Service
          </Link>{" "}
          for help restoring access to your account.
        </p>
      </div>
    </div>
  );
};

export default ForgetPassword;