import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const FeaturedArticle = ({ article }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  };

  return (
    <Link 
      to={`/article/${article.id}`}
      className="block bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl overflow-hidden group hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
    >
      <div className="relative h-[600px]">
        {/* Image */}
        <img 
          src={article.image} 
          alt={article.title}
          className="w-full h-full object-cover"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        
        {/* Content Overlay */}
        <div className="absolute top-6 left-6 flex flex-col gap-3">
          <span className="px-4 py-2 bg-white rounded-full text-sm font-medium w-fit">
            {formatDate(article.date)}
          </span>
          <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium w-fit flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
            {article.category}
          </span>
        </div>

        {/* Title Card */}
        <div className="absolute bottom-6 right-6 max-w-md">
          <div className="bg-white rounded-2xl p-6 shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-black rounded-full mt-2 flex-shrink-0"></span>
              <p className="text-sm font-medium mb-2 text-gray-600">{article.category}</p>
            </div>
            <h2 className="text-2xl font-bold leading-tight mb-0">
              {article.title}
            </h2>
          </div>
        </div>

        {/* Arrow Icon */}
        <div className="absolute bottom-6 left-6">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
            <ArrowUpRight size={24} />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default FeaturedArticle;
