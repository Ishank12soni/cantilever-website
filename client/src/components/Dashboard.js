import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import postService from '../services/postService';

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    try {
      setLoading(true);
      const response = await postService.getMyPosts();
      setPosts(response.posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postService.deletePost(postId);
        setPosts(posts.filter(post => post._id !== postId));
      } catch (error) {
        console.error('Error deleting post:', error);
        alert('Failed to delete post');
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container">
        <div className="text-center">
          <p>Loading your posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="mb-4">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>My Dashboard</h1>
          <Link to="/create-post" className="btn btn-primary">
            Create New Post
          </Link>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="card text-center">
          <h3>No posts yet</h3>
          <p className="mb-3">Start writing your first blog post!</p>
          <Link to="/create-post" className="btn btn-primary">
            Create Your First Post
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {posts.map(post => (
            <div key={post._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>
                    <Link 
                      to={`/post/${post._id}`}
                      style={{ 
                        textDecoration: 'none', 
                        color: 'inherit'
                      }}
                    >
                      {post.title}
                    </Link>
                  </h3>
                  
                  <div style={{ 
                    display: 'flex', 
                    gap: '1rem', 
                    alignItems: 'center',
                    fontSize: '0.9rem',
                    color: '#666',
                    marginBottom: '1rem'
                  }}>
                    <span>Created: {formatDate(post.createdAt)}</span>
                    <span>Updated: {formatDate(post.updatedAt)}</span>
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
                  
                  {post.excerpt && (
                    <p style={{ color: '#666', marginBottom: '1rem' }}>
                      {post.excerpt}
                    </p>
                  )}
                </div>
                
                <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '1rem' }}>
                  <Link 
                    to={`/edit-post/${post._id}`}
                    className="btn btn-secondary"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(post._id)}
                    className="btn btn-danger"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
