
import React from 'react';
import { BookOpen, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white/50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-slate-500 dark:text-slate-400">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
            <div className="flex items-center space-x-1">
                <BookOpen className="h-5 w-5 text-primary-500" />
                <p className="font-display font-semibold text-slate-700 dark:text-slate-200">BookNook</p>
                <p>&copy; {new Date().getFullYear()}. All rights reserved.</p>
            </div>
            <div className="flex items-center space-x-1 text-sm">
                <span>Crafted with</span>
                <Heart className="h-4 w-4 text-red-500 fill-current" />
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;