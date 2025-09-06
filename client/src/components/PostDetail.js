import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import postService from '../services/postService';

const PostDetail = () => {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { id } = useParams();
  const { user } = useAuth();

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await postService.getPost(id);
      setPost(response.post);
    } catch (error) {
      setError('Post not found or you do not have permission to view it');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="container">
        <div className="text-center">
          <p>Loading post...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container">
        <div className="card text-center">
          <h2>Post Not Found</h2>
          <p className="mb-3">{error}</p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isAuthor = user && user.id === post.author._id;

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '2rem auto' }}>
        <div className="card">
          <div className="mb-4">
            <Link to="/" className="btn btn-secondary mb-3">
              ← Back to Home
            </Link>
            
            <h1 style={{ marginBottom: '1rem', color: '#333' }}>
              {post.title}
            </h1>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              fontSize: '0.9rem',
              color: '#666',
              marginBottom: '1rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid #eee'
            }}>
              <div>
                <span>By <strong>{post.author.username}</strong></span>
                <span style={{ margin: '0 1rem' }}>•</span>
                <span>Created: {formatDate(post.createdAt)}</span>
                {post.updatedAt !== post.createdAt && (
                  <>
                    <span style={{ margin: '0 1rem' }}>•</span>
                    <span>Updated: {formatDate(post.updatedAt)}</span>
                  </>
                )}
              </div>
              
              <span style={{
                padding: '0.25rem 0.5rem',
                borderRadius: '0.25rem',
                backgroundColor: post.published ? '#d4edda' : '#f8d7da',
                color: post.published ? '#155724' : '#721c24',
                fontSize: '0.8rem'
              }}>
                {post.published ? 'Published' : 'Draft'}
              </span>
            </div>
            
            {post.tags && post.tags.length > 0 && (
              <div style={{ marginBottom: '2rem' }}>
                {post.tags.map((tag, index) => (
                  <span 
                    key={index}
                    style={{
                      display: 'inline-block',
                      backgroundColor: '#e9ecef',
                      color: '#495057',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.8rem',
                      marginRight: '0.5rem',
                      marginBottom: '0.5rem'
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          <div style={{ 
            lineHeight: '1.8',
            fontSize: '1.1rem',
            color: '#333'
          }}>
            {post.content.split('\n').map((paragraph, index) => (
              <p key={index} style={{ marginBottom: '1rem' }}>
                {paragraph}
              </p>
            ))}
          </div>
          
          {isAuthor && (
            <div style={{ 
              marginTop: '2rem', 
              paddingTop: '1rem', 
              borderTop: '1px solid #eee',
              display: 'flex',
              gap: '1rem'
            }}>
              <Link to={`/edit-post/${post._id}`} className="btn btn-primary">
                Edit Post
              </Link>
              <Link to="/dashboard" className="btn btn-secondary">
                Back to Dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
