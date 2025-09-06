import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import postService from '../services/postService';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchPosts();
  }, [currentPage]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await postService.getAllPosts(currentPage, 10);
      setPosts(response.posts);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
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
          <p>Loading posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="mb-4">
        <h1 className="text-center">Welcome to Our Blog</h1>
        <p className="text-center" style={{ color: '#666', fontSize: '1.1rem' }}>
          Discover amazing stories and insights from our community
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center">
          <p>No posts available yet.</p>
        </div>
      ) : (
        <>
          <div style={{ display: 'grid', gap: '2rem' }}>
            {posts.map(post => (
              <div key={post._id} className="card">
                <h2 style={{ marginBottom: '1rem', color: '#333' }}>
                  <Link 
                    to={`/post/${post._id}`}
                    style={{ 
                      textDecoration: 'none', 
                      color: 'inherit',
                      ':hover': { color: '#007bff' }
                    }}
                  >
                    {post.title}
                  </Link>
                </h2>
                
                {post.excerpt && (
                  <p style={{ 
                    color: '#666', 
                    marginBottom: '1rem',
                    lineHeight: '1.6'
                  }}>
                    {post.excerpt}
                  </p>
                )}
                
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  fontSize: '0.9rem',
                  color: '#888'
                }}>
                  <span>By {post.author.username}</span>
                  <span>{formatDate(post.createdAt)}</span>
                </div>
                
                {post.tags && post.tags.length > 0 && (
                  <div style={{ marginTop: '1rem' }}>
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
            ))}
          </div>

          {totalPages > 1 && (
            <div className="text-center mt-4">
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="btn btn-secondary"
                >
                  Previous
                </button>
                <span style={{ 
                  padding: '10px 20px', 
                  display: 'flex', 
                  alignItems: 'center' 
                }}>
                  Page {currentPage} of {totalPages}
                </span>
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="btn btn-secondary"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
