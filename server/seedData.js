const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
const Blog = require('./models/Blog');
require('dotenv').config();

const sampleUsers = [
  {
    username: 'john_doe',
    email: 'john@example.com',
    password: 'password123',
    bio: 'Full-stack developer passionate about web technologies and open source.',
    profilePic: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  },
  {
    username: 'jane_smith',
    email: 'jane@example.com',
    password: 'password123',
    bio: 'UX designer and writer. Love creating beautiful, user-friendly experiences.',
    profilePic: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
  },
  {
    username: 'tech_guru',
    email: 'tech@example.com',
    password: 'password123',
    bio: 'Technology enthusiast and software architect. Always exploring new tech trends.',
    profilePic: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  }
];

const sampleBlogs = [
  {
    title: 'Getting Started with React: A Beginner\'s Guide',
    content: `# Getting Started with React: A Beginner's Guide

React is a powerful JavaScript library for building user interfaces. In this comprehensive guide, we'll walk through the fundamentals of React and help you get started on your journey to becoming a React developer.

## What is React?

React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called "components."

## Key Concepts

### 1. Components
Components are the building blocks of React applications. They let you split the UI into independent, reusable pieces.

### 2. JSX
JSX is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files.

### 3. State and Props
State is data that can change over time, while props are read-only data passed from parent to child components.

## Getting Started

To create a new React project, you can use Create React App:

\`\`\`bash
npx create-react-app my-app
cd my-app
npm start
\`\`\`

This will create a new React project and start the development server.

## Next Steps

Once you're comfortable with the basics, explore:
- React Hooks
- Context API
- React Router
- State management libraries

Happy coding! 🚀`,
    tags: ['React', 'JavaScript', 'Web Development', 'Frontend'],
    featuredImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop'
  },
  {
    title: 'The Future of Web Development: What to Expect in 2024',
    content: `# The Future of Web Development: What to Expect in 2024

As we move further into 2024, the web development landscape continues to evolve at an unprecedented pace. Let's explore the key trends and technologies that are shaping the future of web development.

## Emerging Technologies

### 1. WebAssembly (WASM)
WebAssembly is revolutionizing web performance by allowing code written in languages like C++, Rust, and Go to run in the browser at near-native speeds.

### 2. Progressive Web Apps (PWAs)
PWAs are becoming the standard for modern web applications, offering native app-like experiences with offline capabilities and push notifications.

### 3. AI-Powered Development
AI tools are increasingly assisting developers in writing code, debugging, and optimizing applications.

## Performance and User Experience

Performance remains a top priority. Core Web Vitals and user experience metrics are becoming increasingly important for SEO and user satisfaction.

## The Rise of Edge Computing

Edge computing is bringing computation closer to users, reducing latency and improving performance for global applications.

## Conclusion

The future of web development is exciting and full of possibilities. Staying updated with these trends will be crucial for developers who want to remain competitive in the industry.`,
    tags: ['Web Development', 'Technology', 'Future', 'Performance'],
    featuredImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop'
  },
  {
    title: 'Mastering CSS Grid: A Complete Tutorial',
    content: `# Mastering CSS Grid: A Complete Tutorial

CSS Grid is one of the most powerful layout systems available to web developers. It provides a two-dimensional layout system that makes complex layouts simple and responsive.

## What is CSS Grid?

CSS Grid is a layout system designed for the web. It lets you lay out items in rows and columns, and has many features that make building complex layouts straightforward.

## Basic Concepts

### Grid Container
The element on which \`display: grid\` is applied. It's the direct parent of all grid items.

### Grid Items
The direct children of the grid container.

### Grid Lines
The dividing lines that make up the structure of the grid.

## Basic Example

\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 100px 100px;
  gap: 20px;
}
\`\`\`

## Advanced Features

- **Grid Areas**: Name grid areas for easier layout management
- **Auto-fit and Auto-fill**: Create responsive grids automatically
- **Grid Alignment**: Control alignment of grid items

## Best Practices

1. Use semantic HTML
2. Plan your grid structure
3. Test on different screen sizes
4. Use CSS Grid with Flexbox for complex layouts

CSS Grid is a game-changer for web layouts. Master it, and you'll have complete control over your page layouts!`,
    tags: ['CSS', 'Grid', 'Layout', 'Web Design'],
    featuredImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop'
  },
  {
    title: 'Building RESTful APIs with Node.js and Express',
    content: `# Building RESTful APIs with Node.js and Express

Node.js and Express.js have become the go-to combination for building fast, scalable web applications and APIs. In this tutorial, we'll build a complete RESTful API from scratch.

## What We'll Build

A complete blog API with the following endpoints:
- GET /api/posts - Retrieve all blog posts
- POST /api/posts - Create a new blog post
- GET /api/posts/:id - Retrieve a specific post
- PUT /api/posts/:id - Update a post
- DELETE /api/posts/:id - Delete a post

## Project Setup

\`\`\`bash
mkdir blog-api
cd blog-api
npm init -y
npm install express mongoose cors dotenv
\`\`\`

## Basic Server Structure

\`\`\`javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes will go here

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
\`\`\`

## Database Models

Create Mongoose models for your data structure and implement CRUD operations.

## Error Handling

Implement proper error handling and validation for robust APIs.

## Testing

Test your API endpoints using tools like Postman or write automated tests.

Building APIs with Node.js and Express is both powerful and enjoyable. The ecosystem is rich with middleware and tools to make development faster and more efficient.`,
    tags: ['Node.js', 'Express', 'API', 'Backend', 'MongoDB'],
    featuredImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop'
  },
  {
    title: 'The Art of Code Review: Best Practices for Teams',
    content: `# The Art of Code Review: Best Practices for Teams

Code review is an essential practice in modern software development. It improves code quality, shares knowledge across the team, and helps catch bugs early. Let's explore the best practices for effective code reviews.

## Why Code Reviews Matter

- **Quality Assurance**: Catch bugs and issues before they reach production
- **Knowledge Sharing**: Team members learn from each other's code
- **Consistency**: Maintain coding standards across the project
- **Documentation**: Code becomes self-documenting through review

## Best Practices

### 1. Keep Reviews Small
Small, focused changes are easier to review thoroughly. Aim for changes that can be reviewed in 15-30 minutes.

### 2. Use a Checklist
Create a standard checklist for reviewers to follow:
- Does the code solve the problem?
- Is it readable and maintainable?
- Are there any security concerns?
- Does it follow team conventions?

### 3. Be Constructive
Focus on the code, not the person. Use "we" language and suggest improvements rather than just pointing out problems.

### 4. Automate What You Can
Use tools for:
- Code formatting (Prettier)
- Linting (ESLint)
- Automated testing
- Security scanning

## Review Process

1. **Self-Review**: Review your own code before submitting
2. **Peer Review**: Get feedback from team members
3. **Address Feedback**: Make necessary changes
4. **Approval**: Get approval before merging

## Tools and Platforms

- GitHub Pull Requests
- GitLab Merge Requests
- Gerrit
- Phabricator

Effective code reviews lead to better software and stronger teams. Make it a priority in your development process!`,
    tags: ['Code Review', 'Best Practices', 'Team Development', 'Software Quality'],
    featuredImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop'
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Blog.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const createdUsers = [];
    for (const userData of sampleUsers) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = new User({
        ...userData,
        password: hashedPassword
      });
      const savedUser = await user.save();
      createdUsers.push(savedUser);
      console.log(`Created user: ${savedUser.username}`);
    }

    // Create blogs
    for (let i = 0; i < sampleBlogs.length; i++) {
      const blogData = sampleBlogs[i];
      const author = createdUsers[i % createdUsers.length];
      
      const blog = new Blog({
        ...blogData,
        author: author._id,
        authorName: author.username,
        authorProfilePic: author.profilePic,
        isPublished: true
      });
      
      const savedBlog = await blog.save();
      console.log(`Created blog: ${savedBlog.title}`);
    }

    console.log('Database seeded successfully!');
    console.log(`Created ${createdUsers.length} users and ${sampleBlogs.length} blogs`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
