import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { FeaturedHeaderProps } from "../types";

const FeaturedHeader = ({ showViewAllLink = true }: FeaturedHeaderProps) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-xl sm:text-2xl font-semibold">Featured ads</h1>
      {showViewAllLink && (
        <Link 
          href="/ProductsPage" 
          className="text-blue-500 hover:underline flex items-center gap-1 sm:gap-2 text-sm sm:text-base"
        >
          Browse All Featured
          <FaArrowRight className="text-xs sm:text-sm" />
        </Link>
      )}
    </div>
  );
};

export default FeaturedHeader; 