import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { stats } from '../mockData';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="bg-white rounded-3xl px-8 py-6 mb-8 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold tracking-tight">
          Ink<span className="font-light">Stream.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link 
            to="/" 
            className="text-sm font-medium hover:text-gray-600 transition-colors"
          >
            Articles <sup className="text-xs text-gray-500">{stats.articles}</sup>
          </Link>
          <Link 
            to="/radio" 
            className="text-sm font-medium hover:text-gray-600 transition-colors"
          >
            Radio <sup className="text-xs text-gray-500">{stats.radio}</sup>
          </Link>
          <Link 
            to="/podcast" 
            className="text-sm font-medium hover:text-gray-600 transition-colors"
          >
            Podcast <sup className="text-xs text-gray-500">{stats.podcasts}</sup>
          </Link>
          <Link 
            to="/be-a-writer" 
            className="text-sm font-medium hover:text-gray-600 transition-colors"
          >
            Be a writer
          </Link>
          <Link 
            to="/talk-to-us" 
            className="text-sm font-medium hover:text-gray-600 transition-colors underline"
          >
            Talk to us
          </Link>
        </nav>

        {/* Search & Menu */}
        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} className="relative">
            <button 
              type="submit"
              className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 w-0 transition-all duration-300 focus:opacity-100 focus:w-64 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-black"
            />
          </form>
          
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="px-6 py-3 rounded-full border-2 border-black hover:bg-black hover:text-white transition-all duration-300 font-medium text-sm"
          >
            {isMenuOpen ? <X size={20} /> : <span>Menu</span>}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="lg:hidden mt-6 pt-6 border-t border-gray-200 flex flex-col gap-4">
          <Link 
            to="/" 
            onClick={() => setIsMenuOpen(false)}
            className="text-sm font-medium hover:text-gray-600 transition-colors"
          >
            Articles <sup className="text-xs text-gray-500">{stats.articles}</sup>
          </Link>
          <Link 
            to="/radio" 
            onClick={() => setIsMenuOpen(false)}
            className="text-sm font-medium hover:text-gray-600 transition-colors"
          >
            Radio <sup className="text-xs text-gray-500">{stats.radio}</sup>
          </Link>
          <Link 
            to="/podcast" 
            onClick={() => setIsMenuOpen(false)}
            className="text-sm font-medium hover:text-gray-600 transition-colors"
          >
            Podcast <sup className="text-xs text-gray-500">{stats.podcasts}</sup>
          </Link>
          <Link 
            to="/be-a-writer" 
            onClick={() => setIsMenuOpen(false)}
            className="text-sm font-medium hover:text-gray-600 transition-colors"
          >
            Be a writer
          </Link>
          <Link 
            to="/talk-to-us" 
            onClick={() => setIsMenuOpen(false)}
            className="text-sm font-medium hover:text-gray-600 transition-colors underline"
          >
            Talk to us
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
