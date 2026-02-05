
import React from 'react';
import './PostList.css';

const PostList = ({ posts, onPostClick }) => {
    if (posts.length === 0) {
        return <div className="no-posts">No posts found.</div>;
    }

    return (
        <div className="post-list">
            {posts.map((post) => (
                <article key={post.id} className="post-card" onClick={() => onPostClick(post)} style={{ cursor: 'pointer' }}>
                    <h2 className="post-title">{post.title}</h2>
                    <p className="post-body">{post.body}</p>
                    <div className="post-footer" style={{ marginTop: 'auto', paddingTop: '1.5rem', display: 'flex', alignItems: 'center' }}>
                        <span style={{ color: 'var(--primary-color)', fontWeight: '600', fontSize: '0.875rem', cursor: 'pointer' }}>Read Article &rarr;</span>
                    </div>
                </article>
            ))}
        </div>
    );
};

export default PostList;
