
import React from 'react';
import { Link } from 'react-router-dom';
import type { Book } from '../../types';
import Card from '../ui/Card';
import StarRating from '../ui/StarRating';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const imageUrl = `https://picsum.photos/seed/${book._id}/400/600`;

  return (
    <Card className="flex flex-col group overflow-hidden">
      <div className="relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={book.title} 
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute top-3 right-3 bg-primary-600/80 text-white text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm">{book.genre}</div>
         <div className="absolute bottom-0 left-0 p-4">
           <h3 className="text-xl font-bold text-white mb-1 truncate drop-shadow-lg">{book.title}</h3>
           <p className="text-slate-300 text-sm drop-shadow-lg">by {book.author}</p>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center mb-4">
            <StarRating rating={book.averageRating || 0} size={18} />
            <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">({(book.averageRating || 0).toFixed(1)} avg. rating)</span>
        </div>
        <p className="text-slate-600 dark:text-slate-300 text-sm mb-5 flex-grow line-clamp-3">
          {book.description}
        </p>
        <Link
          to={`/books/${book._id}`}
          className="mt-auto w-full text-center bg-gradient-to-r from-primary-600 to-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:shadow-lg hover:shadow-primary-500/40 transition-all duration-300 transform hover:scale-105"
        >
          View Details
        </Link>
      </div>
    </Card>
  );
};

export default BookCard;