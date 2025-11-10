
import type { User, Book, Review, PaginatedBooks } from '../types';
// @ts-nocheck
// MOCK API - In a real application, this would be replaced with actual API calls to a backend.
// We use localStorage to persist data across browser refreshes for a better demo experience.

const FAKE_LATENCY = 500;

const simulateRequest = <T,>(data: T): Promise<T> => {
  return new Promise(resolve => setTimeout(() => resolve(data), FAKE_LATENCY));
};

const simulateError = (message: string): Promise<any> => {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(message)), FAKE_LATENCY));
};

const db = {
  users: JSON.parse(localStorage.getItem('db_users') || '[]'),
  books: JSON.parse(localStorage.getItem('db_books') || '[]'),
  reviews: JSON.parse(localStorage.getItem('db_reviews') || '[]'),
};

const saveDb = () => {
  localStorage.setItem('db_users', JSON.stringify(db.users));
  localStorage.setItem('db_books', JSON.stringify(db.books));
  localStorage.setItem('db_reviews', JSON.stringify(db.reviews));
};

// Initialize with some data if empty
if (db.users.length === 0) {
    db.users = [
        { _id: 'user1', name: 'Alice', email: 'alice@example.com', password: 'password123' },
        { _id: 'user2', name: 'Bob', email: 'bob@example.com', password: 'password123' },
    ];
    db.books = [
        { _id: 'book1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', description: 'A novel about the American dream.', genre: 'Fiction', year: 1925, addedBy: 'user1' },
        { _id: 'book2', title: 'To Kill a Mockingbird', author: 'Harper Lee', description: 'A novel about racial injustice in the American South.', genre: 'Fiction', year: 1960, addedBy: 'user1' },
        { _id: 'book3', title: '1984', author: 'George Orwell', description: 'A dystopian novel about totalitarianism.', genre: 'Dystopian', year: 1949, addedBy: 'user2' },
        { _id: 'book4', title: 'The Hobbit', author: 'J.R.R. Tolkien', description: 'A fantasy novel about a hobbit\'s adventure.', genre: 'Fantasy', year: 1937, addedBy: 'user1' },
        { _id: 'book5', title: 'Pride and Prejudice', author: 'Jane Austen', description: 'A romantic novel of manners.', genre: 'Romance', year: 1813, addedBy: 'user2' },
        { _id: 'book6', title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', description: 'A book about the history of humankind.', genre: 'Non-Fiction', year: 2011, addedBy: 'user1' },
    ];
    db.reviews = [
        { _id: 'review1', bookId: 'book1', userId: 'user2', rating: 5, reviewText: 'An absolute masterpiece!', createdAt: new Date().toISOString() },
        { _id: 'review2', bookId: 'book1', userId: 'user1', rating: 4, reviewText: 'A classic for a reason.', createdAt: new Date().toISOString() },
        { _id: 'review3', bookId: 'book2', userId: 'user2', rating: 5, reviewText: 'Profoundly moving and important.', createdAt: new Date().toISOString() },
    ];
    saveDb();
}


const createToken = (user: User) => `fake-jwt-token-for-${user._id}`;

// --- AUTH ---
export const apiLogin = async (credentials: { email: string; password: string }): Promise<{ token: string }> => {
  const user = db.users.find(u => u.email === credentials.email && u.password === credentials.password);
  if (user) {
    const token = createToken(user);
    localStorage.setItem('token', token);
    return simulateRequest({ token });
  }
  return simulateError('Invalid email or password');
};

export const apiSignup = async (userData: { name: string; email: string; password: string }): Promise<{ token: string }> => {
  if (db.users.some(u => u.email === userData.email)) {
    return simulateError('Email already exists');
  }
  const newUser: User = { _id: `user${Date.now()}`, ...userData };
  db.users.push(newUser);
  saveDb();
  const token = createToken(newUser);
  localStorage.setItem('token', token);
  return simulateRequest({ token });
};

export const apiGetUserProfile = async (): Promise<User> => {
    const token = localStorage.getItem('token');
    if(!token) return simulateError('Not authenticated');
    const userId = token.replace('fake-jwt-token-for-', '');
    const user = db.users.find(u => u._id === userId);
    if(user) {
        const { password, ...userProfile } = user;
        return simulateRequest(userProfile as User);
    }
    return simulateError('User not found');
}

// --- BOOKS ---
export const apiGetBooks = async (page = 1, limit = 5, search = '', genre = '', sort = ''): Promise<PaginatedBooks> => {
  let filteredBooks = [...db.books];

  if (search) {
    const searchTerm = search.toLowerCase();
    filteredBooks = filteredBooks.filter(b => b.title.toLowerCase().includes(searchTerm) || b.author.toLowerCase().includes(searchTerm));
  }
  if (genre) {
    filteredBooks = filteredBooks.filter(b => b.genre === genre);
  }

  const booksWithRatings = filteredBooks.map(book => {
    const bookReviews = db.reviews.filter(r => r.bookId === book._id);
    const totalRating = bookReviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = bookReviews.length > 0 ? totalRating / bookReviews.length : 0;
    return { ...book, averageRating };
  });

  if (sort === 'year_asc') booksWithRatings.sort((a, b) => a.year - b.year);
  if (sort === 'year_desc') booksWithRatings.sort((a, b) => b.year - a.year);
  if (sort === 'rating_asc') booksWithRatings.sort((a, b) => a.averageRating - b.averageRating);
  if (sort === 'rating_desc') booksWithRatings.sort((a, b) => b.averageRating - b.averageRating);

  const totalBooks = booksWithRatings.length;
  const totalPages = Math.ceil(totalBooks / limit);
  const paginatedBooks = booksWithRatings.slice((page - 1) * limit, page * limit);

  const populatedBooks = paginatedBooks.map(book => ({
    ...book,
    addedBy: db.users.find(u => u._id === book.addedBy) || { _id: book.addedBy, name: 'Unknown', email: '' }
  }));

  return simulateRequest({
    books: populatedBooks,
    currentPage: page,
    totalPages,
    totalBooks,
  });
};

export const apiGetBookById = async (id: string): Promise<Book> => {
  const book = db.books.find(b => b._id === id);
  if (book) {
     const bookReviews = db.reviews.filter(r => r.bookId === book._id);
    const totalRating = bookReviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = bookReviews.length > 0 ? totalRating / bookReviews.length : 0;

    return simulateRequest({ 
      ...book, 
      averageRating,
      addedBy: db.users.find(u => u._id === book.addedBy) || { _id: book.addedBy, name: 'Unknown', email: '' } 
    });
  }
  return simulateError('Book not found');
};

export const apiAddBook = async (bookData: Omit<Book, '_id' | 'addedBy' | 'averageRating'>): Promise<Book> => {
  const user = await apiGetUserProfile();
  const newBook = { ...bookData, _id: `book${Date.now()}`, addedBy: user._id };
  db.books.unshift(newBook);
  saveDb();
  return simulateRequest(newBook);
};

export const apiUpdateBook = async (id: string, bookData: Partial<Book>): Promise<Book> => {
  const user = await apiGetUserProfile();
  const bookIndex = db.books.findIndex(b => b._id === id);
  if (bookIndex === -1) return simulateError('Book not found');
  if (db.books[bookIndex].addedBy !== user._id) return simulateError('Unauthorized');
  
  db.books[bookIndex] = { ...db.books[bookIndex], ...bookData };
  saveDb();
  return simulateRequest(db.books[bookIndex]);
};

export const apiDeleteBook = async (id: string): Promise<{ message: string }> => {
  const user = await apiGetUserProfile();
  const bookIndex = db.books.findIndex(b => b._id === id);
  if (bookIndex === -1) return simulateError('Book not found');
  if (db.books[bookIndex].addedBy !== user._id) return simulateError('Unauthorized');
  
  db.books.splice(bookIndex, 1);
  db.reviews = db.reviews.filter(r => r.bookId !== id); // Also delete associated reviews
  saveDb();
  return simulateRequest({ message: 'Book deleted successfully' });
};

// --- REVIEWS ---
export const apiGetReviewsForBook = async (bookId: string): Promise<Review[]> => {
  const reviews = db.reviews.filter(r => r.bookId === bookId).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const populatedReviews = reviews.map(review => ({
    ...review,
    userId: db.users.find(u => u._id === review.userId) || { _id: review.userId, name: 'Unknown', email: '' }
  }));
  return simulateRequest(populatedReviews);
};

export const apiAddReview = async (bookId: string, reviewData: { rating: number; reviewText: string }): Promise<Review> => {
  const user = await apiGetUserProfile();
  const newReview: Review = {
    ...reviewData,
    _id: `review${Date.now()}`,
    bookId,
    userId: user,
    createdAt: new Date().toISOString(),
  };
  db.reviews.unshift(newReview);
  saveDb();
  return simulateRequest(newReview);
};

export const apiDeleteReview = async (reviewId: string): Promise<{ message: string }> => {
  const user = await apiGetUserProfile();
  const reviewIndex = db.reviews.findIndex(r => r._id === reviewId);
  if (reviewIndex === -1) return simulateError('Review not found');
  if (db.reviews[reviewIndex].userId !== user._id) return simulateError('Unauthorized');

  db.reviews.splice(reviewIndex, 1);
  saveDb();
  return simulateRequest({ message: 'Review deleted successfully' });
};

export const apiGetUserActivity = async (userId: string): Promise<{ books: Book[]; reviews: Review[] }> => {
    const books = db.books.filter(b => b.addedBy === userId);
    const reviews = db.reviews.filter(r => r.userId === userId).map(review => ({
        ...review,
        book: db.books.find(b => b._id === review.bookId)
    }));
    return simulateRequest({ books, reviews });
}
