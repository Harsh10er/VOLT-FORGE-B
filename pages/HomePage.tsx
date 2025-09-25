import React from 'react';
import { articles } from '../data/mockArticles';
import ArticleCard from '../components/ArticleCard';
import Hero from '../components/Hero';

const HomePage: React.FC = () => {
  const featuredArticles = articles.slice(0, 4);
  const recentArticles = articles.slice(0, 6);

  return (
    <div>
      <Hero articles={featuredArticles} />

      <h2 className="text-3xl font-bold text-black border-l-4 border-gray-300 pl-4 mb-8">Latest Articles</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {recentArticles.map(article => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;