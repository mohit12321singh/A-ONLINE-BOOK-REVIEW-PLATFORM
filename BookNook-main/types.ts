
export interface User {
  _id: string;
  name: string;
  email: string;
}

export interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  genre: string;
  year: number;
  addedBy: User | string;
  averageRating?: number;
}

export interface Review {
  _id: string;
  bookId: string;
  userId: User;
  rating: number;
  reviewText: string;
  createdAt: string;
}

export interface PaginatedBooks {
  books: Book[];
  currentPage: number;
  totalPages: number;
  totalBooks: number;
}
