
import React from 'react';
import './PostDetail.css';

const PostDetail = ({ post, onBack }) => {
    return (
        <div className="post-detail-container">
            <button onClick={onBack} className="back-button">
                &larr; Back to Posts
            </button>

            <article className="post-detail-card">
                <h1 className="detail-title">{post.title}</h1>

                <div className="post-meta">
                    <span className="meta-tag">Views: {post.views}</span>
                    <span className="meta-tag">Likes: {post.reactions?.likes || 0}</span>
                </div>

                <div className="detail-body">
                    {post.body}
                </div>

                <div className="post-tags">
                    {post.tags?.map(tag => (
                        <span key={tag} className="tag">#{tag}</span>
                    ))}
                </div>
            </article>
        </div>
    );
};

export default PostDetail;
