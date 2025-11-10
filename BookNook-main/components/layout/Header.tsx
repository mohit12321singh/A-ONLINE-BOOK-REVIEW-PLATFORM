
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { Sun, Moon, BookOpen, User as UserIcon, LogOut, PlusCircle } from 'lucide-react';
import Button from '../ui/Button';

const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-primary-100/50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-300'
        : 'text-slate-600 hover:bg-slate-200/50 dark:text-slate-300 dark:hover:bg-slate-700/50'
    }`;


  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <BookOpen className="h-8 w-8 text-primary-600 dark:text-primary-400" />
          <h1 className="text-2xl font-display font-bold text-slate-800 dark:text-white">BookNook</h1>
        </Link>
        <div className="flex items-center space-x-2 sm:space-x-4">
          <nav className="hidden md:flex items-center space-x-2">
            <NavLink to="/" className={navLinkClasses}>
              Home
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/add-book" className={navLinkClasses}>
                <PlusCircle size={16} />
                <span>Add Book</span>
              </NavLink>
            )}
          </nav>

          <button onClick={toggleTheme} className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-colors">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          
          {isAuthenticated ? (
            <div className="flex items-center space-x-2">
              <Link to="/profile" className="hidden sm:flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors text-slate-600 hover:bg-slate-200/50 dark:text-slate-300 dark:hover:bg-slate-700/50">
                <UserIcon size={20} />
                <span className="font-medium">{user?.name}</span>
              </Link>
              <button
                onClick={logout}
                className="p-2 rounded-full text-red-500 hover:bg-red-500/10 transition-colors"
                aria-label="Logout"
              >
                <LogOut size={20}/>
              </button>
            </div>
          ) : (
            <div className="space-x-2 flex items-center">
              <Link
                to="/login"
                className="text-slate-600 dark:text-slate-300 px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Login
              </Link>
              <Link to="/signup">
                <Button variant="primary" size="sm">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;