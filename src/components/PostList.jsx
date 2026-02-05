
import React from 'react';
import './PostList.css';

const PostList = ({ posts }) => {
    if (posts.length === 0) {
        return <div className="no-posts">No posts found.</div>;
    }

    return (
        <div className="post-list">
            {posts.map((post) => (
                <article key={post.id} className="post-card">
                    <h2 className="post-title">{post.title}</h2>
                    <p className="post-body">{post.body}</p>
                </article>
            ))}
        </div>
    );
};

export default PostList;
