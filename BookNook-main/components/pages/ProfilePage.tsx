
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import type { Book, Review } from '../../types';
import { apiGetUserActivity } from '../../services/api';
import Spinner from '../ui/Spinner';
import { Link } from 'react-router-dom';
import StarRating from '../ui/StarRating';
import Card from '../ui/Card';
import { Book as BookIcon, MessageSquare } from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [activity, setActivity] = useState<{ books: Book[]; reviews: Review[] } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchActivity = async () => {
      if (user) {
        try {
          const data = await apiGetUserActivity(user._id);
          setActivity(data);
        } catch (err: any) {
          setError(err.message || "Failed to fetch user activity.");
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchActivity();
  }, [user]);

  if (isLoading) return <div className="flex justify-center py-24"><Spinner /></div>;
  if (error) return <div className="text-center text-red-500 bg-red-500/10 p-4 rounded-lg">{error}</div>;
  if (!user || !activity) return <div className="text-center">Could not load profile.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <Card className="p-8 text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-blue-500 rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold mb-4">
            {user.name.charAt(0)}
        </div>
        <h1 className="text-4xl font-display font-bold">{user.name}</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">{user.email}</p>
      </Card>

      <Card>
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-display font-bold flex items-center"><BookIcon className="mr-3 text-primary-500" />Books Added ({activity.books.length})</h2>
        </div>
        <div className="p-6">
            {activity.books.length > 0 ? (
            <div className="space-y-4">
                {activity.books.map(book => (
                <div key={book._id} className="bg-slate-100/50 dark:bg-slate-900/50 p-4 rounded-lg flex justify-between items-center transition-colors hover:bg-slate-200/50 dark:hover:bg-slate-700/50">
                    <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">{book.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">by {book.author}</p>
                    </div>
                    <Link to={`/books/${book._id}`} className="text-sm font-semibold text-primary-600 hover:underline">View Book</Link>
                </div>
                ))}
            </div>
            ) : (
            <p className="text-slate-500 dark:text-slate-400">You haven't added any books yet.</p>
            )}
        </div>
      </Card>

      <Card>
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-display font-bold flex items-center"><MessageSquare className="mr-3 text-primary-500" />Your Reviews ({activity.reviews.length})</h2>
        </div>
        <div className="p-6">
        {activity.reviews.length > 0 ? (
          <div className="space-y-6">
            {activity.reviews.map(review => (
              <div key={review._id} className="bg-slate-100/50 dark:bg-slate-900/50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-sm text-slate-500">Review for </span>
                    <Link to={`/books/${(review as any).book._id}`} className="font-semibold text-primary-600 hover:underline">{(review as any).book.title}</Link>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex-shrink-0 ml-4">{new Date(review.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center mb-2">
                    <StarRating rating={review.rating} size={18} />
                </div>
                <p className="text-slate-700 dark:text-slate-300 italic">"{review.reviewText}"</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-500 dark:text-slate-400">You haven't written any reviews yet.</p>
        )}
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;