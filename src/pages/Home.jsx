import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import Header from '../components/Header';
import FeaturedArticle from '../components/FeaturedArticle';
import ArticleCard from '../components/ArticleCard';
import { articles } from '../mockData';

const Home = () => {
  const featuredArticle = articles.find(a => a.featured);
  const otherArticles = articles.filter(a => !a.featured).slice(0, 6);
  const sidebarArticle = articles[1];

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-[1400px] mx-auto">
        <Header />

        {/* Hero Section */}
        <div className="mb-8">
          <div className="flex items-end justify-between mb-6">
            <h1 className="text-6xl md:text-7xl font-bold">
              Best <span className="font-light italic">of the week</span>
            </h1>
            <Link 
              to="/all-posts" 
              className="text-sm font-medium flex items-center gap-2 hover:gap-3 transition-all group"
            >
              See all posts 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Featured Article - Takes 2 columns */}
            <div className="lg:col-span-2">
              <FeaturedArticle article={featuredArticle} />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Ad Card */}
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-8 relative overflow-hidden min-h-[280px] flex flex-col justify-between">
                <div className="relative z-10">
                  <span className="px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-xs font-medium inline-flex items-center gap-1.5 mb-6">
                    <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
                    ADS
                  </span>
                  
                  <div className="space-y-2 mb-6">
                    <p className="text-xs uppercase tracking-wide font-medium text-gray-700">Become A</p>
                    <h3 className="text-2xl font-bold leading-tight">BROADCAST MEMBER</h3>
                  </div>
                  
                  <h4 className="text-3xl font-bold mb-6 leading-tight">
                    Real talk in a<br />corporate world
                  </h4>
                  
                  <button className="text-sm font-medium underline hover:no-underline transition-all">
                    Learn more
                  </button>
                </div>
                
                <button className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300">
                  <Plus size={24} />
                </button>
              </div>

              {/* Secondary Article */}
              <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl overflow-hidden relative group hover:shadow-xl transition-all duration-500">
                <Link to={`/article/${sidebarArticle.id}`} className="block">
                  <div className="relative h-[280px]">
                    <img 
                      src={sidebarArticle.image} 
                      alt={sidebarArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="bg-white rounded-2xl p-4 inline-block">
                        <p className="text-sm font-bold flex items-center gap-2">
                          See all picks 
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </p>
                      </div>
                    </div>
                    
                    <div className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center text-sm font-bold">
                      24
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* More Articles Grid */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold mb-6">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link 
            to="/all-posts"
            className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all duration-300 hover:gap-3"
          >
            View All Articles
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
