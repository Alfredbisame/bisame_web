"use client";

import { useState } from 'react';
import WriteReviewButton from './WriteReviewButton';
import ReviewList from './Reviews/ReviewList';
import ReviewSkeleton from './Reviews/ReviewSkeleton';
import ReviewError from './Reviews/ReviewError';
import NoReviews from './Reviews/NoReviews';
import LoadMoreButton from './Reviews/LoadMoreButton';
import { useProductReviews } from './hooks/useProductReviews';
import { formatDate } from './utils/reviewUtils';

const REVIEWS_PER_PAGE = 5;

const Reviews = () => {
  const { reviews, isLoading, error, handleReviewSubmit } = useProductReviews();
  const [visibleCount, setVisibleCount] = useState(REVIEWS_PER_PAGE);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + REVIEWS_PER_PAGE);
  };

  if (isLoading) {
    return (
      <div className="md:col-span-3">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Customer Reviews</h2>
          <div className="bg-gray-200 h-10 w-32 rounded animate-pulse"></div>
        </div>
        <ReviewSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="md:col-span-3">
        <ReviewError onRetry={() => window.location.reload()} />
      </div>
    );
  }

  return (
    <div className="md:col-span-3">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Customer Reviews</h2>
        <WriteReviewButton onReviewSubmit={handleReviewSubmit} />
      </div>
      {reviews.length > 0 ? (
        <>
          <ReviewList reviews={reviews} formatDate={formatDate} visibleCount={visibleCount} />
          {visibleCount < reviews.length && (
            <LoadMoreButton onClick={handleLoadMore} />
          )}
        </>
      ) : (
        <NoReviews />
      )}
    </div>
  );
};

export default Reviews;
