
import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Book } from '../../types';
import BookForm from '../book/BookForm';
import { apiAddBook } from '../../services/api';

const AddBookPage: React.FC = () => {
  const navigate = useNavigate();

  const handleAddBook = async (bookData: Omit<Book, '_id' | 'addedBy' | 'averageRating'>) => {
    try {
      const newBook = await apiAddBook(bookData);
      navigate(`/books/${newBook._id}`);
    } catch (error: any) {
      alert(error.message || 'Failed to add book');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-display font-bold">Add a New Book</h1>
        <p className="text-slate-500 mt-2">Share your favorite reads with the community.</p>
      </div>
      <BookForm onSubmit={handleAddBook} />
    </div>
  );
};

export default AddBookPage;