import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../data/mockArticles';
import { Article } from '../types';
import { CloseIcon, SearchIcon } from './IconComponents';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<Article[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Focus input when modal opens
      setTimeout(() => inputRef.current?.focus(), 100);
      // Disable body scroll
      document.body.style.overflow = 'hidden';
    } else {
      // Reset state and enable body scroll on close
      setSearchTerm('');
      setResults([]);
      document.body.style.overflow = 'auto';
    }

    // Cleanup function
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  useEffect(() => {
    if (searchTerm.length > 2) {
      const lowercasedTerm = searchTerm.toLowerCase();
      const filtered = articles.filter(
        (article) =>
          article.title.toLowerCase().includes(lowercasedTerm) ||
          article.excerpt.toLowerCase().includes(lowercasedTerm) ||
          article.tags.some(tag => tag.toLowerCase().includes(lowercasedTerm))
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [searchTerm]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-white/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      ></div>

      <div className="relative z-10 mt-[10vh] w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-gray-200">
        <div className="flex items-center p-4 border-b border-gray-200">
          <SearchIcon className="h-6 w-6 text-gray-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for articles..."
            className="w-full bg-transparent text-black text-lg placeholder-gray-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:text-black hover:bg-gray-100 transition-colors"
            aria-label="Close search"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        
        <div className="max-h-[60vh] overflow-y-auto">
          {searchTerm.length > 2 && results.length === 0 && (
            <p className="p-8 text-center text-gray-500">No results found.</p>
          )}
          {results.length > 0 && (
            <ul className="p-4 space-y-2">
              {results.map((article) => (
                <li key={article.slug}>
                  <Link
                    to={`/article/${article.slug}`}
                    onClick={onClose}
                    className="block p-4 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="font-bold text-black">{article.title}</h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{article.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;