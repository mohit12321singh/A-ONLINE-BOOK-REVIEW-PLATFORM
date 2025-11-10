
import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  setRating?: (rating: number) => void;
  size?: number;
  className?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, setRating, size = 20, className }) => {
  return (
    <div className={`flex items-center ${className}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={`transition-all duration-150 ${
            rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300 dark:text-slate-600'
          } ${setRating ? 'cursor-pointer hover:scale-125' : 'cursor-default'}`}
          onClick={() => setRating?.(star)}
        />
      ))}
    </div>
  );
};

export default StarRating;