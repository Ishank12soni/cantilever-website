const express = require('express');
const jwt = require('jsonwebtoken');
const mockData = require('../mockData');
const config = require('../config');

const router = express.Router();

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Get all published blog posts
router.get('/', async (req, res) => {
  try {
    const publishedPosts = mockData.posts.findPublished();
    
    // Add author info
    const postsWithAuthors = publishedPosts.map(post => ({
      ...post,
      author: mockData.users.findById(post.author) || { username: 'Unknown' }
    }));

    res.json({
      posts: postsWithAuthors,
      currentPage: 1,
      totalPages: 1,
      totalPosts: publishedPosts.length
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all posts for authenticated user
router.get('/my-posts', verifyToken, async (req, res) => {
  try {
    const userPosts = mockData.posts.findByAuthor(req.userId);
    
    // Add author info
    const postsWithAuthors = userPosts.map(post => ({
      ...post,
      author: mockData.users.findById(post.author) || { username: 'Unknown' }
    }));

    res.json({ posts: postsWithAuthors });
  } catch (error) {
    console.error('Get my posts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single blog post
router.get('/:id', async (req, res) => {
  try {
    const post = mockData.posts.findById(parseInt(req.params.id));
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Only show published posts to non-authors
    if (!post.published && (!req.userId || post.author !== req.userId)) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const postWithAuthor = {
      ...post,
      author: mockData.users.findById(post.author) || { username: 'Unknown' }
    };

    res.json({ post: postWithAuthor });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new blog post
router.post('/', verifyToken, async (req, res) => {
  try {
    const { title, content, tags, published } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const post = mockData.posts.create({
      title,
      content,
      tags: tags || [],
      published: published || false,
      author: req.userId
    });

    const postWithAuthor = {
      ...post,
      author: mockData.users.findById(post.author) || { username: 'Unknown' }
    };

    res.status(201).json({ post: postWithAuthor });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update blog post
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { title, content, tags, published } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const post = mockData.posts.findById(parseInt(req.params.id));

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is the author
    if (post.author !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updatedPost = mockData.posts.update(parseInt(req.params.id), {
      title,
      content,
      tags: tags || [],
      published: published !== undefined ? published : post.published
    });

    const postWithAuthor = {
      ...updatedPost,
      author: mockData.users.findById(updatedPost.author) || { username: 'Unknown' }
    };

    res.json({ post: postWithAuthor });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete blog post
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const post = mockData.posts.findById(parseInt(req.params.id));

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is the author
    if (post.author !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    mockData.posts.delete(parseInt(req.params.id));

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
