import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ArticleBrowser from './ArticleBrowser';
import ArticleDetail from './ArticleDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/articles" element={<ArticleBrowser />} />
        <Route path="/article/:slug" element={<ArticleDetail />} />
      </Routes>
    </Router>
  );
}

export default App;