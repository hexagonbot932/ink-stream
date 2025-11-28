import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import ArticleCard from '../components/ArticleCard';
import { articles } from '../mockData';
import { ArrowLeft, Search } from 'lucide-react';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (query) {
      const searchResults = articles.filter(article => 
        article.title.toLowerCase().includes(query.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        article.category.toLowerCase().includes(query.toLowerCase()) ||
        article.author.toLowerCase().includes(query.toLowerCase())
      );
      setResults(searchResults);
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-[1400px] mx-auto">
        <Header />

        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 mb-8 text-sm font-medium hover:gap-3 transition-all group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to home
        </Link>

        {/* Search Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Search size={32} />
            <h1 className="text-4xl md:text-5xl font-bold">Search Results</h1>
          </div>
          <p className="text-gray-600 text-lg">
            {query ? (
              <>
                Found <span className="font-bold">{results.length}</span> result{results.length !== 1 ? 's' : ''} for 
                <span className="font-bold"> "{query}"</span>
              </>
            ) : (
              'Enter a search query to find articles'
            )}
          </p>
        </div>

        {/* Results */}
        {query && results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : query && results.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl">
            <Search size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg mb-2">No articles found</p>
            <p className="text-gray-400">Try different keywords or browse all articles</p>
            <Link 
              to="/all-posts"
              className="inline-block mt-6 px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
            >
              Browse All Articles
            </Link>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl">
            <Search size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">Start searching for articles</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
