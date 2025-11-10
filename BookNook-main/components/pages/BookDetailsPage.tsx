
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import type { Book, Review } from '../../types';
import { apiGetBookById, apiGetReviewsForBook, apiDeleteBook, apiAddReview, apiDeleteReview } from '../../services/api';
import Spinner from '../ui/Spinner';
import StarRating from '../ui/StarRating';
import ReviewForm from '../review/ReviewForm';
import ReviewCard from '../review/ReviewCard';
import RatingChart from '../review/RatingChart';
import Card from '../ui/Card';
import { useAuth } from '../../hooks/useAuth';
import { Edit, Trash2, Calendar, Tag, User as UserIcon } from 'lucide-react';

const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookAndReviews = useCallback(async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const bookData = await apiGetBookById(id);
      setBook(bookData);
      const reviewsData = await apiGetReviewsForBook(id);
      setReviews(reviewsData);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch book details.');
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchBookAndReviews();
  }, [fetchBookAndReviews]);

  const handleDeleteBook = async () => {
    if (!id) return;
    if (window.confirm('Are you sure you want to delete this book? This action cannot be undone.')) {
      try {
        await apiDeleteBook(id);
        navigate('/');
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  const handleAddReview = async (rating: number, reviewText: string) => {
    if (!id) return;
    try {
      await apiAddReview(id, { rating, reviewText });
      fetchBookAndReviews(); // Refetch to show new review
    } catch (err: any) {
      alert(err.message);
    }
  };
  
  const handleDeleteReview = async (reviewId: string) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await apiDeleteReview(reviewId);
        fetchBookAndReviews(); // Refetch to remove review
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  if (isLoading) return <div className="flex justify-center py-24"><Spinner /></div>;
  if (error) return <div className="text-center text-red-500 bg-red-500/10 p-4 rounded-lg">{error}</div>;
  if (!book) return <div className="text-center py-16 text-slate-500">Book not found.</div>;

  const imageUrl = `https://picsum.photos/seed/${book._id}/1200/400`;
  const isOwner = user && typeof book.addedBy !== 'string' && book.addedBy._id === user._id;

  return (
    <div className="space-y-10">
      <Card className="!rounded-2xl overflow-hidden -mt-4 md:-mt-8">
        <div className="relative">
            <img src={imageUrl} alt={book.title} className="w-full h-56 md:h-72 object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 md:p-8">
                <h1 className="text-3xl md:text-5xl font-display font-bold text-white drop-shadow-lg">{book.title}</h1>
                <p className="text-lg md:text-xl text-slate-200 mt-1 drop-shadow-md">by {book.author}</p>
            </div>
            {isOwner && (
                <div className="absolute top-4 right-4 flex space-x-2">
                    <Link to={`/edit-book/${book._id}`} className="p-2.5 bg-white/20 text-white rounded-full hover:bg-white/30 backdrop-blur-sm transition-colors">
                        <Edit size={20} />
                    </Link>
                    <button onClick={handleDeleteBook} className="p-2.5 bg-red-600/50 text-white rounded-full hover:bg-red-600/70 backdrop-blur-sm transition-colors">
                        <Trash2 size={20} />
                    </button>
                </div>
            )}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 md:p-8">
                <div className="flex items-center mb-4">
                    <StarRating rating={book.averageRating || 0} size={24} />
                    <span className="ml-3 text-slate-600 dark:text-slate-400">
                        <span className="font-bold text-slate-800 dark:text-slate-100">{book.averageRating?.toFixed(1) || '0.0'}</span> / 5 average rating
                    </span>
                </div>
                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">{book.description}</p>
            </Card>
            <div>
                <h2 className="text-3xl font-display font-bold mb-4">Reviews ({reviews.length})</h2>
                <div className="space-y-6">
                    {isAuthenticated && <ReviewForm onSubmit={handleAddReview} />}
                    {reviews.length > 0 ? (
                        reviews.map(review => <ReviewCard key={review._id} review={review} onDelete={handleDeleteReview} />)
                    ) : (
                        <Card className="p-6 text-center text-slate-500 dark:text-slate-400">
                            <p>No reviews yet. Be the first to share your thoughts!</p>
                        </Card>
                    )}
                </div>
            </div>
        </div>
        <div className="space-y-6">
            <Card className="p-6">
                <h3 className="text-xl font-display font-bold mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">Details</h3>
                <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                    <li className="flex items-center"><Tag size={16} className="mr-3 text-primary-500"/><strong>Genre:</strong><span className="ml-auto">{book.genre}</span></li>
                    <li className="flex items-center"><Calendar size={16} className="mr-3 text-primary-500"/><strong>Published:</strong><span className="ml-auto">{book.year}</span></li>
                    <li className="flex items-center"><UserIcon size={16} className="mr-3 text-primary-500"/><strong>Added by:</strong><span className="ml-auto">{typeof book.addedBy === 'object' ? book.addedBy.name : 'Unknown'}</span></li>
                </ul>
            </Card>
            <Card className="p-6">
                <h3 className="text-xl font-display font-bold mb-2">Rating Distribution</h3>
                <RatingChart reviews={reviews} />
            </Card>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;