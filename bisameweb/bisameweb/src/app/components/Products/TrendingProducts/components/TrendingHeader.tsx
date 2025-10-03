import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { TrendingHeaderProps } from "../types";

const TrendingHeader = ({ showViewAllLink = true }: TrendingHeaderProps) => {
  return (
    <div className="flex justify-between items-center mb-4 sm:mb-6">
      <h1 className="text-xl sm:text-2xl font-bold">Trending</h1>
      {showViewAllLink && (
        <Link 
          href="/ProductsPage" 
          className="text-blue-500 hover:underline flex items-center gap-1 sm:gap-2 text-sm sm:text-base"
        >
          Browse All Trending
          <FaArrowRight className="text-xs sm:text-sm" />
        </Link>
      )}
    </div>
  );
};

export default TrendingHeader; 