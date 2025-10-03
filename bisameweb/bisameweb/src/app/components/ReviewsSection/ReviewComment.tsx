import React from 'react';
import type { Reply } from './types';

interface ReviewCommentProps {
  comment: string;
  reply?: Reply[];
}

import Avatar from './Avatar';

const ReviewComment: React.FC<ReviewCommentProps> = ({ comment, reply }) => (
  <div className="flex flex-col gap-2">
    <div className="self-start max-w-[70%]">
      <p className="text-sm text-gray-800 leading-relaxed mb-1 bg-blue-100 rounded-2xl px-4 py-1 inline-block shadow-sm border border-blue-200">
        {comment}
      </p>
    </div>
    {reply && reply.length > 0 && reply.map((r, idx) => (
      <div key={idx} className="flex items-end justify-end self-end max-w-[70%] gap-2">
        <div className="flex flex-col items-end">
          <span className="text-xs text-gray-500 mb-1">{r.name} <span className="ml-2 text-[10px] text-gray-400">{r.postdate}</span></span>
          <span className="text-sm bg-orange-100 text-gray-800 rounded-2xl px-4 py-1 inline-block text-right shadow-sm border border-orange-200">
            {r.reply}
          </span>
        </div>
        <Avatar name={r.name} avatar={r.profile} />
      </div>
    ))}
  </div>
);

export default ReviewComment; 