
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/mockArticles';
import NotFoundPage from './NotFoundPage';

const ArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const article = articles.find(a => a.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <Link to={`/category/${article.category}`} className="text-gray-500 uppercase font-bold text-sm hover:text-black hover:underline transition-colors duration-300">
          {article.category}
        </Link>
        <h1 className="text-4xl md:text-5xl font-extrabold text-black mt-2 mb-4 leading-tight">{article.title}</h1>
        <div className="flex items-center text-gray-600">
          <img src={article.author.avatarUrl} alt={article.author.name} className="w-10 h-10 rounded-full mr-4" />
          <div>
            <p className="font-semibold text-black">{article.author.name}</p>
            <p className="text-sm">{new Date(article.publishedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
      </div>
      
      <img src={article.imageUrl} alt={article.title} className="w-full rounded-lg shadow-lg mb-8" />
      
      <div 
        className="prose prose-lg max-w-none text-gray-700 prose-p:text-gray-700 prose-headings:text-black prose-a:text-black prose-a:underline hover:prose-a:text-gray-600"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
      
      <div className="mt-10 pt-6 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-black mb-4">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {article.tags.map(tag => (
            <span key={tag} className="bg-gray-100 text-gray-800 text-sm font-medium px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;