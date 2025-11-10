
import React, { useState } from 'react';
import Button from '../ui/Button';
import StarRating from '../ui/StarRating';
import { useAuth } from '../../hooks/useAuth';
import Card from '../ui/Card';

interface ReviewFormProps {
  onSubmit: (rating: number, reviewText: string) => Promise<void>;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert('Please select a rating.');
      return;
    }
    setIsLoading(true);
    await onSubmit(rating, reviewText);
    setRating(0);
    setReviewText('');
    setIsLoading(false);
  };

  return (
    <Card className="p-6 md:p-8">
      <h3 className="text-xl font-display font-bold mb-4">Write a review</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your Rating</label>
          <StarRating rating={rating} setRating={setRating} size={28} />
        </div>
        <div>
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder={`What did you think, ${user?.name}?`}
            rows={4}
            className="w-full px-4 py-2.5 border rounded-lg bg-slate-50/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/70 transition duration-200 border-slate-300 dark:border-slate-600"
            required
          />
        </div>
        <div className="pt-2">
            <Button type="submit" isLoading={isLoading} className="!w-auto">Submit Review</Button>
        </div>
      </form>
    </Card>
  );
};

export default ReviewForm;