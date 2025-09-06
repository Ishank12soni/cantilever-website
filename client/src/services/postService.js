import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
};

const postService = {
  getAllPosts: async (page = 1, limit = 10) => {
    const response = await axios.get(`${API_URL}/posts?page=${page}&limit=${limit}`);
    return response.data;
  },

  getPost: async (id) => {
    const response = await axios.get(`${API_URL}/posts/${id}`);
    return response.data;
  },

  getMyPosts: async () => {
    const response = await axios.get(`${API_URL}/posts/my-posts`, getAuthHeaders());
    return response.data;
  },

  createPost: async (postData) => {
    const response = await axios.post(`${API_URL}/posts`, postData, getAuthHeaders());
    return response.data;
  },

  updatePost: async (id, postData) => {
    const response = await axios.put(`${API_URL}/posts/${id}`, postData, getAuthHeaders());
    return response.data;
  },

  deletePost: async (id) => {
    const response = await axios.delete(`${API_URL}/posts/${id}`, getAuthHeaders());
    return response.data;
  }
};

export default postService;
