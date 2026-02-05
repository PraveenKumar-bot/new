
import React, { useEffect, useState } from 'react';
import { fetchPosts } from './services/api';
import PostList from './components/PostList';
import SearchInput from './components/SearchInput';
import Loading from './components/Loading';
import ErrorMessage from './components/ErrorMessage';
import PostDetail from './components/PostDetail';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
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
        <h1>Insights.</h1>
        <p>Curated thoughts on technology and design.</p>
      </header>

      <main className="app-main">
        {selectedPost ? (
          <PostDetail post={selectedPost} onBack={() => setSelectedPost(null)} />
        ) : (
          <>
            <SearchInput value={searchTerm} onChange={setSearchTerm} />

            {loading && <Loading />}
            {error && <ErrorMessage message={error} />}
            {!loading && !error && <PostList posts={filteredPosts} onPostClick={setSelectedPost} />}
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} Demo Project</p>
      </footer>
    </div>
  );
}

export default App;
