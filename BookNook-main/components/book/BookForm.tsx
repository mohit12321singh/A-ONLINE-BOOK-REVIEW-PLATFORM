
import React, { useState } from 'react';
import type { Book } from '../../types';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface BookFormProps {
  onSubmit: (bookData: any) => Promise<void>;
  existingBook?: Book | null;
}

const BookForm: React.FC<BookFormProps> = ({ onSubmit, existingBook = null }) => {
  const [title, setTitle] = useState(existingBook?.title || '');
  const [author, setAuthor] = useState(existingBook?.author || '');
  const [description, setDescription] = useState(existingBook?.description || '');
  const [genre, setGenre] = useState(existingBook?.genre || '');
  const [year, setYear] = useState(existingBook?.year || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const bookData = {
      title,
      author,
      description,
      genre,
      year: Number(year),
    };
    await onSubmit(bookData);
    setIsLoading(false);
  };

  return (
    <Card className="p-8 sm:p-10">
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
          <Input
            id="title"
            label="Title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Input
            id="author"
            label="Author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>
        <Input
          id="description"
          label="Description"
          as="textarea"
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
          <Input
            id="genre"
            label="Genre"
            type="text"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
          />
          <Input
            id="year"
            label="Published Year"
            type="number"
            value={year.toString()}
            max={new Date().getFullYear()}
            min="0"
            onChange={(e) => setYear(Number(e.target.value))}
            required
          />
        </div>
        <div className="pt-4">
            <Button type="submit" isLoading={isLoading} size="lg" className="w-full">
            {existingBook ? 'Update Book' : 'Add Book'}
            </Button>
        </div>
      </form>
    </Card>
  );
};

export default BookForm;