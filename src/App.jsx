
import React, { useEffect, useState } from 'react';
import { fetchPosts } from './services/api';
import PostList from './components/PostList';
import SearchInput from './components/SearchInput';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const data = await fetchPosts();
        setPosts(data);
        setError(null);
      } catch (err) {
        setError("Failed to load posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Blogging App</h1>
        <p>Explore our latest articles</p>
      </header>

      <main className="app-main">
        <SearchInput value={searchTerm} onChange={setSearchTerm} />

        {loading && <Loading />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && <PostList posts={filteredPosts} />}
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Demo Project</p>
      </footer>
    </div>
  );
}

export default App;
