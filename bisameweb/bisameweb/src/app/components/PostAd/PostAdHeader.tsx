import { ArrowLeft } from 'lucide-react';

interface PostAdHeaderProps {
  onClear?: () => Promise<void> | void;
  onBack?: () => void;
}

const PostAdHeader = ({ onClear, onBack }: PostAdHeaderProps) => {
  return (
    <header className="bg-white/80 backdrop-blur-sm rounded-t-2xl p-6 flex justify-between items-center border-b border-gray-100 mx-4 mt-4 shadow-sm">
      {onBack ? (
        <button 
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800 transition-colors p-2 -ml-2 rounded-lg hover:bg-gray-100"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      ) : (
        <div className="w-9"></div>
      )}
      
      <h1 className="text-gray-800 text-lg font-semibold">
        Create Listing
      </h1>
      
      <button 
        onClick={onClear}
        className="text-orange-500 hover:text-orange-600 text-sm font-medium px-3 py-2 rounded-lg hover:bg-orange-50 transition-all duration-200"
      >
        Clear
      </button>
    </header>
  );
};

export default PostAdHeader;
