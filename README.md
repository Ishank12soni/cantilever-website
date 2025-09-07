# Blog Website

A full-stack blog application with user authentication and CRUD operations for blog posts.

## Features

- **User Authentication**: Register, login, and logout functionality
- **Blog Management**: Create, read, update, and delete blog posts
- **User Dashboard**: Manage your own posts
- **Responsive Design**: Modern and mobile-friendly UI
- **Tag System**: Add tags to categorize posts
- **Draft System**: Save posts as drafts or publish immediately

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router for navigation
- Axios for API calls
- Context API for state management

## Prerequisites

Before running this application, make sure you have the following installed:

1. **Node.js** (version 14 or higher)
2. **MongoDB** (local installation or MongoDB Atlas)
3. **npm** (comes with Node.js)

## Installation

1. **Clone or download the project**
   ```bash
   cd blog-website
   ```

2. **Install dependencies for all parts**
   ```bash
   npm run install-all
   ```

3. **Set up MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Update the MongoDB connection string in `server/config.js` if needed
   - Default connection: `mongodb://localhost:27017/blog-app`

4. **Start the application**
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 5000) and frontend development server (port 3000).

## Manual Setup (if npm run install-all doesn't work)

1. **Install root dependencies**
   ```bash
   npm install
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

3. **Install client dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

## Usage

1. **Start the backend server**
   ```bash
   npm run server
   ```

2. **Start the frontend (in a new terminal)**
   ```bash
   npm run client
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Blog Posts
- `GET /api/posts` - Get all published posts (with pagination)
- `GET /api/posts/:id` - Get a specific post
- `GET /api/posts/my-posts` - Get current user's posts (requires token)
- `POST /api/posts` - Create a new post (requires token)
- `PUT /api/posts/:id` - Update a post (requires token)
- `DELETE /api/posts/:id` - Delete a post (requires token)

## Project Structure

```
blog-website/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # React Context for state management
│   │   ├── services/       # API service functions
│   │   └── utils/          # Utility functions
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/             # MongoDB models
│   ├── routes/             # Express routes
│   ├── middleware/         # Custom middleware
│   ├── config.js           # Configuration
│   ├── index.js            # Server entry point
│   └── package.json
├── package.json            # Root package.json
└── README.md
```

## Environment Variables

Create a `.env` file in the server directory with:

```
MONGODB_URI=mongodb://localhost:27017/blog-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

## Deployment

### Backend (Heroku)
1. Create a Heroku app
2. Set environment variables in Heroku dashboard
3. Connect your GitHub repository
4. Deploy from the main branch

### Frontend (Netlify)
1. Build the React app: `npm run build`
2. Deploy the `client/build` folder to Netlify
3. Set environment variables for API URL

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
# cantilever-website
