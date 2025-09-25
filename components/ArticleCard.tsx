
import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
      <Link to={`/article/${article.slug}`}>
        <div className="relative">
          <img className="w-full h-48 object-cover" src={article.imageUrl} alt={article.title} />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
          <span className="absolute top-4 left-4 bg-gray-100 text-gray-800 text-xs font-bold uppercase px-2 py-1 rounded">
            {article.category}
          </span>
        </div>
      </Link>
      <div className="p-6">
        <h3 className="text-xl font-bold text-black mb-2 leading-tight">
          <Link to={`/article/${article.slug}`} className="hover:text-gray-700 transition-colors duration-300">
            {article.title}
          </Link>
        </h3>
        <p className="text-gray-600 text-sm mb-4">{article.excerpt}</p>
        <div className="flex items-center text-xs text-gray-500">
          <img src={article.author.avatarUrl} alt={article.author.name} className="w-6 h-6 rounded-full mr-2"/>
          <span>By {article.author.name}</span>
          <span className="mx-2">&bull;</span>
          <span>{new Date(article.publishedDate).toLocaleString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;