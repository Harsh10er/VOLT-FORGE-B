import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';

interface HeroProps {
  articles: Article[];
}

const Hero: React.FC<HeroProps> = ({ articles }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNext = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % articles.length);
      setIsAnimating(false);
    }, 500); // Corresponds to fadeOut animation duration
  }, [articles.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000); // Change slide every 7 seconds
    return () => clearInterval(timer);
  }, [handleNext]);

  const goToSlide = (index: number) => {
    if (index === currentIndex) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsAnimating(false);
    }, 500);
  };
  
  const activeArticle = articles[currentIndex];

  return (
    <div className="relative w-full min-h-[70vh] md:min-h-[80vh] flex items-center justify-center rounded-2xl overflow-hidden bg-gray-100 mb-12 shadow-2xl">
      {/* Background Images */}
      {articles.map((article, index) => (
        <img
          key={article.slug}
          src={article.imageUrl}
          alt={article.title}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out animate-zoom-in ${index === currentIndex ? 'opacity-10' : 'opacity-0'}`}
        />
      ))}
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />

      {/* Content */}
      <div className={`relative z-10 text-center p-4 md:p-8 max-w-4xl transition-opacity duration-500 ${isAnimating ? 'animate-fade-out' : 'animate-fade-in'}`}>
        {activeArticle && (
          <>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-black to-gray-600 leading-tight mb-4">
              {activeArticle.title}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-8">
              {activeArticle.excerpt}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={`/article/${activeArticle.slug}`}
                className="w-full sm:w-auto inline-block bg-black text-white font-bold py-3 px-8 rounded-full hover:bg-gray-800 transition-transform duration-300 hover:scale-105"
              >
                Read Story
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {articles.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === index ? 'bg-black scale-125' : 'bg-gray-400/50 hover:bg-gray-500'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;