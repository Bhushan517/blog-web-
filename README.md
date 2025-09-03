# Blogging Platform (Medium Clone)

A full-stack blogging platform built with Node.js, Express, MongoDB, and React. Features include user authentication, blog creation, comments, likes, and user profiles.

## Features

### Backend Features
- **User Authentication**: JWT-based signup/login with password hashing
- **Blog Management**: Create, read, update, delete blogs with markdown support
- **Comments System**: Add comments to blog posts
- **Like System**: Like/unlike blog posts
- **User Profiles**: User profiles with bio, profile pictures, and blog lists
- **Follow System**: Follow/unfollow other users
- **Search & Filtering**: Search blogs by title, content, or tags
- **Pagination**: Paginated blog listings
- **SEO-Friendly URLs**: Blog posts use slugs instead of IDs

### Frontend Features
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Authentication**: Login/signup forms with validation
- **Blog Feed**: Homepage with blog cards and search functionality
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Optimistic UI updates for likes and comments

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling framework
- **React Markdown** - Markdown rendering

## Project Structure

```
blog-platform/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   └── Blog.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── blogRoutes.js
│   │   └── userRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── blogController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── Header.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blog-platform
   ```

2. **Backend Setup**
   ```bash
   cd server
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the server directory:
   ```env
   MONGO_URI=mongodb://localhost:27017/blog-platform
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   NODE_ENV=development
   ```

4. **Frontend Setup**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start the Backend**
   ```bash
   cd server
   npm run dev
   ```
   The server will start on `http://localhost:5000`

2. **Start the Frontend**
   ```bash
   cd client
   npm run dev
   ```
   The client will start on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Blogs
- `GET /api/blogs` - Get all blogs (with pagination)
- `GET /api/blogs/:slug` - Get single blog by slug
- `POST /api/blogs` - Create new blog
- `PUT /api/blogs/:id` - Update blog
- `DELETE /api/blogs/:id` - Delete blog
- `POST /api/blogs/:id/like` - Toggle like on blog
- `POST /api/blogs/:id/comment` - Add comment to blog

### Users
- `GET /api/users/:username` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/:userId/follow` - Follow/unfollow user
- `GET /api/users/:userId/followers` - Get user's followers
- `GET /api/users/:userId/following` - Get user's following

## Database Schema

### User Model
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  profilePic: String (default placeholder),
  bio: String (max 500 chars),
  followers: [ObjectId],
  following: [ObjectId],
  timestamps: true
}
```

### Blog Model
```javascript
{
  title: String (required),
  content: String (required),
  slug: String (auto-generated),
  tags: [String],
  author: ObjectId (ref: User),
  authorName: String,
  authorProfilePic: String,
  likes: [ObjectId],
  comments: [{
    user: ObjectId,
    text: String,
    username: String,
    userProfilePic: String,
    timestamps: true
  }],
  readTime: Number (auto-calculated),
  featuredImage: String,
  isPublished: Boolean,
  timestamps: true
}
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Future Enhancements

- [ ] Rich text editor for blog creation
- [ ] Image upload functionality
- [ ] Email notifications
- [ ] Social media sharing
- [ ] Blog categories and tags filtering
- [ ] User dashboard with analytics
- [ ] Dark mode toggle
- [ ] Progressive Web App (PWA) features
- [ ] Real-time notifications
- [ ] Blog series and collections
