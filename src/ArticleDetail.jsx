import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './App.css';

function ArticleDetail() {
  const { slug } = useParams();

  return (
    <div className="container">
      <h2>Article Detail</h2>
      <p>You are viewing: <strong>{slug}</strong></p>
      <Link to="/articles">← Back to Articles</Link>
    </div>
  );
}

export default ArticleDetail;