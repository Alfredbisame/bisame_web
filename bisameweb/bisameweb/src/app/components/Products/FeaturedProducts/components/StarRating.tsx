import { FaStar } from "react-icons/fa";
import { StarRatingProps } from "../types";

const StarRating = ({ rating = 4, showLabel = true }: StarRatingProps) => {
  return (
    <div className="flex items-center mb-2">
      <div className="flex text-[10px] sm:text-xs md:text-sm">
        {Array(5).fill(0).map((_, index) => (
          <span key={index} className={index < rating ? "text-yellow-500" : "text-gray-300"}>
            <FaStar />
          </span>
        ))}
      </div>
      {showLabel && (
        <span className="text-gray-600 text-[10px] sm:text-xs ml-1 sm:ml-2">
          (New)
        </span>
      )}
    </div>
  );
};

export default StarRating; 