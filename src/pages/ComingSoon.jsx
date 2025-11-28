import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Radio, Mic } from 'lucide-react';
import Header from '../components/Header';

const ComingSoon = () => {
  const location = useLocation();
  const isRadio = location.pathname.includes('radio');
  const isPodcast = location.pathname.includes('podcast');
  const isWriter = location.pathname.includes('writer');
  const isTalkToUs = location.pathname.includes('talk');

  const getIcon = () => {
    if (isRadio) return <Radio size={64} />;
    if (isPodcast) return <Mic size={64} />;
    return null;
  };

  const getTitle = () => {
    if (isRadio) return 'Radio';
    if (isPodcast) return 'Podcast';
    if (isWriter) return 'Be a Writer';
    if (isTalkToUs) return 'Talk to Us';
    return 'Coming Soon';
  };

  const getDescription = () => {
    if (isRadio) return 'Listen to curated travel stories and destination guides in audio format.';
    if (isPodcast) return 'In-depth conversations with travel experts, adventurers, and locals from around the world.';
    if (isWriter) return 'Share your travel experiences and become a contributor to our community.';
    if (isTalkToUs) return 'We\'d love to hear from you! Get in touch with our team.';
    return 'This feature is coming soon!';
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
          Back to home
        </Link>

        {/* Coming Soon Content */}
        <div className="bg-white rounded-3xl p-12 md:p-20 text-center shadow-sm">
          {getIcon() && (
            <div className="text-gray-300 mb-6 flex justify-center">
              {getIcon()}
            </div>
          )}
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{getTitle()}</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {getDescription()}
          </p>
          <div className="inline-block px-8 py-3 bg-gray-100 rounded-full font-medium text-gray-500">
            Coming Soon
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
