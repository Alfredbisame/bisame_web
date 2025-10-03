import React from "react";
import { FaArrowRight, FaSpinner } from "react-icons/fa";

interface SubmitButtonProps {
  isLoading: boolean;
  text?: string;
  loadingText?: string;
}

const SubmitButton: React.FC<SubmitButtonProps> = ({ 
  isLoading, 
  text = "SIGN IN", 
  loadingText = "Signing in..." 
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

export default SubmitButton; 