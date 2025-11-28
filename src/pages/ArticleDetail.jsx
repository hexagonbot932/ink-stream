import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Star, Share2, Bookmark } from 'lucide-react';
import Header from '../components/Header';
import ArticleCard from '../components/ArticleCard';
import { articles } from '../mockData';
import { toast } from '../hooks/use-toast';

const ArticleDetail = () => {
  const { id } = useParams();
  const article = articles.find(a => a.id === parseInt(id));
  const relatedArticles = articles
    .filter(a => a.id !== parseInt(id) && a.category === article?.category)
    .slice(0, 3);

  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-100 p-4 md:p-8">
        <div className="max-w-[1400px] mx-auto">
          <Header />
          <div className="text-center py-20">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <Link to="/" className="text-blue-600 hover:underline">Return to Home</Link>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link copied!",
      description: "Article link copied to clipboard"
    });
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    toast({
      title: isBookmarked ? "Bookmark removed" : "Article bookmarked!",
      description: isBookmarked ? "Removed from your saved articles" : "Added to your saved articles"
    });
  };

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
          Back to articles
        </Link>

        {/* Article Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <article className="bg-white rounded-3xl overflow-hidden shadow-sm">
              {/* Hero Image */}
              <div className="relative h-[500px]">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12">
                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium flex items-center gap-2">
                    <span className="w-2 h-2 bg-black rounded-full"></span>
                    {article.category}
                  </span>
                  <span className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={16} />
                    {article.readTime}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm font-medium">
                    <Star size={16} className="fill-yellow-400 text-yellow-400" />
                    {article.rating}
                  </span>
                  <span className="text-sm text-gray-600">{formatDate(article.date)}</span>
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  {article.title}
                </h1>

                {/* Author */}
                <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                    {article.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium">{article.author}</p>
                    <p className="text-sm text-gray-600">Travel Writer</p>
                  </div>
                </div>

                {/* Article Content */}
                <div className="prose prose-lg max-w-none">
                  <p className="text-xl text-gray-700 leading-relaxed mb-6">
                    {article.excerpt}
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {article.content}
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                  <h2 className="text-2xl font-bold mt-8 mb-4">Why Visit This Destination?</h2>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                  <h2 className="text-2xl font-bold mt-8 mb-4">Best Time to Visit</h2>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                  </p>
                  <h2 className="text-2xl font-bold mt-8 mb-4">Travel Tips</h2>
                  <ul className="list-disc list-inside text-gray-700 leading-relaxed mb-6 space-y-2">
                    <li>Book accommodations in advance during peak season</li>
                    <li>Learn basic local phrases to enhance your experience</li>
                    <li>Pack appropriate clothing for the climate</li>
                    <li>Respect local customs and traditions</li>
                    <li>Try authentic local cuisine at family-owned restaurants</li>
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4 mt-12 pt-8 border-t border-gray-200">
                  <button 
                    onClick={handleShare}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-100 rounded-full font-medium hover:bg-gray-200 transition-colors"
                  >
                    <Share2 size={18} />
                    Share
                  </button>
                  <button 
                    onClick={handleBookmark}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-colors ${
                      isBookmarked 
                        ? 'bg-black text-white hover:bg-gray-800' 
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    <Bookmark size={18} className={isBookmarked ? 'fill-white' : ''} />
                    {isBookmarked ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Author Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h3 className="text-xl font-bold mb-6">About the Author</h3>
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4">
                  {article.author.split(' ').map(n => n[0]).join('')}
                </div>
                <h4 className="font-bold text-lg mb-2">{article.author}</h4>
                <p className="text-sm text-gray-600 mb-4">Travel Writer & Photographer</p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Passionate about exploring the world and sharing authentic travel experiences with fellow adventurers.
                </p>
              </div>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h3 className="text-xl font-bold mb-6">Related Articles</h3>
                <div className="space-y-4">
                  {relatedArticles.map((relatedArticle) => (
                    <Link 
                      key={relatedArticle.id}
                      to={`/article/${relatedArticle.id}`}
                      className="block group"
                    >
                      <div className="flex gap-4">
                        <img 
                          src={relatedArticle.image} 
                          alt={relatedArticle.title}
                          className="w-24 h-24 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="flex-1">
                          <h4 className="font-bold text-sm mb-2 line-clamp-2 group-hover:text-gray-600 transition-colors">
                            {relatedArticle.title}
                          </h4>
                          <p className="text-xs text-gray-600">{relatedArticle.readTime}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
