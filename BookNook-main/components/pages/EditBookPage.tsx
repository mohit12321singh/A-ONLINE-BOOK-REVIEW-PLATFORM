
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Book } from '../../types';
import BookForm from '../book/BookForm';
import { apiGetBookById, apiUpdateBook } from '../../services/api';
import Spinner from '../ui/Spinner';

const EditBookPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBook = async () => {
      if (!id) return;
      try {
        const data = await apiGetBookById(id);
        setBook(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleEditBook = async (bookData: Partial<Book>) => {
    if (!id) return;
    try {
      await apiUpdateBook(id, bookData);
      navigate(`/books/${id}`);
    } catch (error: any) {
      alert(error.message || 'Failed to update book');
    }
  };

  if (isLoading) return <div className="flex justify-center py-12"><Spinner /></div>;
  if (error) return <div className="text-center text-red-500 bg-red-500/10 p-4 rounded-lg">{error}</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-display font-bold">Edit Book Details</h1>
        <p className="text-slate-500 mt-2">Update the information for "{book?.title}".</p>
      </div>
      {book && <BookForm onSubmit={handleEditBook} existingBook={book} />}
    </div>
  );
};

export default EditBookPage;