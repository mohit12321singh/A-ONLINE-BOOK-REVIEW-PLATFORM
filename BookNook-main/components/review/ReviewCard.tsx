
import React from 'react';
import type { Review } from '../../types';
import StarRating from '../ui/StarRating';
import { useAuth } from '../../hooks/useAuth';
import { Trash2 } from 'lucide-react';
import Card from '../ui/Card';

interface ReviewCardProps {
  review: Review;
  onDelete: (reviewId: string) => void;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review, onDelete }) => {
    const { user } = useAuth();
    const isAuthor = user?._id === review.userId._id;

  return (
    <Card className="p-5 flex space-x-4">
      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-500 rounded-full flex items-center justify-center font-bold text-xl text-white">
        {review.userId.name.charAt(0)}
      </div>
      <div className="flex-grow">
        <div className="flex justify-between items-start">
            <div>
                <p className="font-semibold text-slate-800 dark:text-slate-100">{review.userId.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                    {new Date(review.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
            </div>
            <div className="flex items-center space-x-3">
                <StarRating rating={review.rating} size={18} />
                {isAuthor && (
                    <button onClick={() => onDelete(review._id)} className="text-red-500 hover:text-red-700 hover:bg-red-500/10 rounded-full p-1.5 transition-colors">
                        <Trash2 size={16} />
                    </button>
                )}
            </div>
        </div>
        <p className="mt-3 text-slate-700 dark:text-slate-300">{review.reviewText}</p>
      </div>
    </Card>
  );
};

export default ReviewCard;