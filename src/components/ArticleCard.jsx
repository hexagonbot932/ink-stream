import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star } from 'lucide-react';

const ArticleCard = ({ article, size = 'medium' }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  };

  const cardHeight = size === 'small' ? 'h-[300px]' : 'h-[400px]';

  return (
    <Link 
      to={`/article/${article.id}`}
      className={`block bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl overflow-hidden group hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${cardHeight}`}
    >
      <div className="relative h-full">
        {/* Image */}
        <img 
          src={article.image} 
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        
        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between">
          {/* Top Info */}
          <div className="flex items-start justify-between gap-2">
            <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
              {article.category}
            </span>
            <div className="flex items-center gap-1 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium">
              <Star size={12} className="fill-yellow-400 text-yellow-400" />
              <span>{article.rating}</span>
            </div>
          </div>

          {/* Bottom Info */}
          <div className="space-y-3">
            <h3 className="text-white text-xl font-bold leading-tight line-clamp-2">
              {article.title}
            </h3>
            <div className="flex items-center gap-4 text-white/90 text-xs">
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {article.readTime}
              </span>
              <span>{formatDate(article.date)}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;
