
import React, { useState, useEffect, useCallback } from 'react';
import type { Book, PaginatedBooks } from '../../types';
import { apiGetBooks } from '../../services/api';
import BookCard from '../book/BookCard';
import Spinner from '../ui/Spinner';
import Pagination from '../book/Pagination';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import Card from '../ui/Card';

const HomePage: React.FC = () => {
  const [data, setData] = useState<PaginatedBooks | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parseInt(searchParams.get('page') || '1', 10);
  const search = searchParams.get('search') || '';
  const genre = searchParams.get('genre') || '';
  const sort = searchParams.get('sort') || '';
  
  const [searchInput, setSearchInput] = useState(search);

  const fetchBooks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiGetBooks(page, 6, search, genre, sort);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch books.');
    } finally {
      setIsLoading(false);
    }
  }, [page, search, genre, sort]);
  
  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handlePageChange = (newPage: number) => {
    setSearchParams(prev => {
        prev.set('page', newPage.toString());
        return prev;
    });
    window.scrollTo(0, 0);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(prev => {
        prev.set('search', searchInput);
        prev.set('page', '1');
        return prev;
    });
  };
  
  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const {name, value} = e.target;
    setSearchParams(prev => {
        if(value) {
            prev.set(name, value);
        } else {
            prev.delete(name);
        }
        prev.set('page', '1');
        return prev;
    });
  }
  
  const commonSelectClasses = "w-full md:w-auto px-4 py-2.5 border rounded-lg bg-slate-50/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/70 transition duration-200 border-slate-300 dark:border-slate-600";

  return (
    <div className="space-y-12">
      <div className="text-center pt-8">
        <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-blue-400">
          Discover Your Next Read
        </h1>
        <p className="mt-4 text-lg max-w-2xl mx-auto text-slate-600 dark:text-slate-400">Explore a world of books. Add your favorites, share your thoughts, and find new stories to love.</p>
      </div>

      <Card className="p-4 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 items-center">
            <form onSubmit={handleSearchSubmit} className="relative md:col-span-3 lg:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
                type="text"
                placeholder="Search by title or author..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border rounded-lg bg-slate-50/50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/70 transition duration-200 border-slate-300 dark:border-slate-600"
            />
            </form>
            <select name="genre" value={genre} onChange={handleFilterChange} className={commonSelectClasses}>
                <option value="">All Genres</option>
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Dystopian">Dystopian</option>
                <option value="Romance">Romance</option>
            </select>
            <select name="sort" value={sort} onChange={handleFilterChange} className={commonSelectClasses}>
                <option value="">Sort By</option>
                <option value="rating_desc">Rating (High to Low)</option>
                <option value="rating_asc">Rating (Low to High)</option>
                <option value="year_desc">Year (Newest First)</option>
                <option value="year_asc">Year (Oldest First)</option>
            </select>
        </div>
      </Card>

      {isLoading ? (
        <div className="flex justify-center py-12"><Spinner /></div>
      ) : error ? (
        <div className="text-center text-red-500 bg-red-500/10 p-4 rounded-lg">{error}</div>
      ) : data && data.books.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.books.map((book: Book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
          <Pagination
            currentPage={data.currentPage}
            totalPages={data.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <div className="text-center py-16 text-slate-500 dark:text-slate-400">
            <h3 className="text-2xl font-semibold">No Books Found</h3>
            <p className="mt-2">Try adjusting your search or filters to find what you're looking for.</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;