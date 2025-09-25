
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { articles } from '../data/mockArticles';
import { Category } from '../types';
import ArticleCard from '../components/ArticleCard';
import NotFoundPage from './NotFoundPage';

const CategoryPage: React.FC = () => {
  const { categoryName } = useParams<{ categoryName: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryName]);

  const isValidCategory = Object.values(Category).includes(categoryName as Category);

  if (!isValidCategory) {
    return <NotFoundPage />;
  }
  
  const filteredArticles = articles.filter(a => a.category === categoryName);

  return (
    <div>
      <h1 className="text-4xl font-extrabold text-black border-l-4 border-gray-300 pl-4 mb-8">
        {categoryName}
      </h1>
      
      {filteredArticles.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map(article => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No articles found in this category yet.</p>
      )}
    </div>
  );
};

export default CategoryPage;