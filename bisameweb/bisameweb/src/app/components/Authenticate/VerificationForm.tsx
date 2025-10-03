'use client';
import { useRef } from "react";
import { FaSpinner } from "react-icons/fa";
import { Toaster } from 'react-hot-toast';
import { useVerificationForm } from './useVerificationForm';

const VerificationForm: React.FC = () => {
  const inputRefs = useRef<HTMLInputElement[]>([]);
  
  const {
    verificationCode,
    handleCodeChange,
    handleSubmit,
    handleResendCode,
    isVerifying,
    isResending,
    isSubmitting
  } = useVerificationForm();
  
  const handleChange = (index: number, value: string) => {
    handleCodeChange(index, value);
    
    // Auto-focus next input
    if (value && index < 4) {
      inputRefs.current[index + 1]?.focus();
    }
  };
  
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !verificationCode[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
  
  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-md shadow-lg">
        <Toaster position="top-right" />
        
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Verify your account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            We&apos;ve sent a verification code to your phone
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="flex justify-center space-x-4">
            {verificationCode.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  if (el) inputRefs.current[index] = el;
                }}
                type="text"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(index, e.target.value)}
                onKeyDown={e => handleKeyDown(index, e)}
                className="w-12 h-12 text-center text-2xl font-bold border-2 rounded-md focus:border-orange-500 focus:ring-2 focus:ring-orange-400 outline-none transition-all"
                disabled={isSubmitting}
              />
            ))}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={handleResendCode}
              disabled={isResending}
              className="text-sm text-orange-500 hover:text-orange-600 disabled:text-orange-300 disabled:cursor-not-allowed"
            >
              {isResending ? (
                <>
                  <FaSpinner className="animate-spin inline mr-2" />
                  Resending...
                </>
              ) : (
                'Resend code'
              )}
            </button>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || verificationCode.some(digit => !digit)}
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-orange-300 disabled:cursor-not-allowed"
          >
            {isVerifying ? (
              <>
                <FaSpinner className="animate-spin mr-2" />
                Verifying...
              </>
            ) : (
              'Verify Account'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerificationForm;
