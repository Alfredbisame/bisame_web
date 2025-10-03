import React from "react";
import { FaSpinner, FaArrowRight } from "react-icons/fa";

interface SignUpButtonProps {
  isLoading: boolean;
  text?: string;
  loadingText?: string;
}

const SignUpButton: React.FC<SignUpButtonProps> = ({ 
  isLoading, 
  text = "SIGN UP", 
  loadingText = "SIGNING UP..." 
}) => (
  <div className="flex items-center justify-center">
    <button
      type="submit"
      disabled={isLoading}
      className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded focus:outline-none flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <FaSpinner className="animate-spin" />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          <span>{text}</span>
          <FaArrowRight />
        </>
      )}
    </button>
  </div>
);

export default SignUpButton; 