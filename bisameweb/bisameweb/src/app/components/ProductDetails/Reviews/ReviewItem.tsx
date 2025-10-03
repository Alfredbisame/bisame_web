import React from 'react';
import Image from 'next/image';
import { Review } from '../types';

interface ReviewItemProps {
  review: Review;
  formatDate: (dateString: string) => string;
}

// Function to add width and height to image URL in the format /500/500
const getImageUrl = (imageLink: string, width = 100, height = 100) => {
  if (!imageLink) return '/placeholder.jpg';
  let url = imageLink.replaceAll('image.', 'images.');
  if (!url.match(/\/\d+\/\d+$/)) {
    url = url.replace(/\/$/, '');
    url = `${url}/${width}/${height}`;
  }
  return url;
};

const ReviewItem: React.FC<ReviewItemProps> = ({ review, formatDate }) => {
  return (
    <div className="border-b pb-6">
      <div className="flex items-center mb-3">
        <Image
          src={review.profile ? getImageUrl(review.profile, 100, 100) : "/Avatar.png"}
          alt={review.replyname}
          width={40}
          height={40}
          className="rounded-full"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/Avatar.png';
          }}
        />
        <div className="ml-4">
          <h3 className="font-semibold">{review.replyname}</h3>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`text-lg ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
              >
                ★
              </span>
            ))}
            <span className="text-gray-500 text-sm ml-2">{formatDate(review.postdate)}</span>
          </div>
        </div>
      </div>
      <p className="text-gray-700">{review.comment}</p>
    </div>
  );
};

export default ReviewItem; 