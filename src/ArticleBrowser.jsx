import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import './App.css';

const articles = [
  { title: 'React Router Guide', category: 'tech', slug: 'react-router-guide' },
  { title: 'Finance Tips 2025', category: 'finance', slug: 'finance-tips-2025' },
  { title: 'Tech Trends 2025', category: 'tech', slug: 'tech-trends-2025' },
  { title: 'Investing Basics', category: 'finance', slug: 'investing-basics' },
];

function ArticleBrowser() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category');

  const filteredArticles = category
    ? articles.filter(article => article.category === category)
    : articles;

  const handleFilter = (cat) => {
    setSearchParams({ category: cat });
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="container">
      <h1>Article Browser</h1>
      <div className="filters">
        <button onClick={() => handleFilter('tech')}>Tech</button>
        <button onClick={() => handleFilter('finance')}>Finance</button>
        <button onClick={clearFilters}>Clear Filters</button>
      </div>
      <ul className="article-list">
        {filteredArticles.map(article => (
          <li key={article.slug}>
            <Link to={`/article/${article.slug}`}>{article.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ArticleBrowser;