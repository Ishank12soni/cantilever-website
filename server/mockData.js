// Mock data storage for development
let users = [];
let posts = [];
let nextUserId = 1;
let nextPostId = 1;

const mockData = {
  users: {
    create: (userData) => {
      const user = {
        _id: nextUserId++,
        ...userData,
        createdAt: new Date()
      };
      users.push(user);
      return user;
    },
    findByEmail: (email) => users.find(u => u.email === email),
    findById: (id) => users.find(u => u._id === id),
    findByEmailOrUsername: (email, username) => 
      users.find(u => u.email === email || u.username === username)
  },
  
  posts: {
    create: (postData) => {
      const post = {
        _id: nextPostId++,
        ...postData,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      posts.push(post);
      return post;
    },
    findById: (id) => posts.find(p => p._id === id),
    findByAuthor: (authorId) => posts.filter(p => p.author === authorId),
    findPublished: () => posts.filter(p => p.published),
    update: (id, updateData) => {
      const index = posts.findIndex(p => p._id === id);
      if (index !== -1) {
        posts[index] = { ...posts[index], ...updateData, updatedAt: new Date() };
        return posts[index];
      }
      return null;
    },
    delete: (id) => {
      const index = posts.findIndex(p => p._id === id);
      if (index !== -1) {
        return posts.splice(index, 1)[0];
      }
      return null;
    },
    count: () => posts.length
  }
};

module.exports = mockData;
