import { ArrowRight, Loader2 } from 'lucide-react';

interface SubmitButtonProps {
  isEnabled: boolean;
  isLoading?: boolean;
  text?: string;
  onClick?: () => void;
}

const SubmitButton = ({ 
  isEnabled, 
  isLoading = false, 
  text = "Next",
  onClick 
}: SubmitButtonProps) => {
  return (
    <button
      type="button"
      disabled={!isEnabled || isLoading}
      onClick={onClick}
      className={`w-full py-4 px-6 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
        isEnabled && !isLoading
          ? 'bg-gradient-to-r from-blue-500 to-orange-500 hover:from-blue-600 hover:to-orange-600 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
      }`}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Processing...</span>
        </>
      ) : (
        <>
          <span>{text}</span>
          {isEnabled && <ArrowRight className="w-4 h-4" />}
        </>
      )}
    </button>
  );
};

export default SubmitButton;
