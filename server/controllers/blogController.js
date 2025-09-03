const Blog = require('../models/Blog');
const User = require('../models/User');

exports.getBlogs = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = (req.query.search || '').trim();

    const query = {};
    if (search) {
      query.$or = [
        { title: new RegExp(search, 'i') },
        { content: new RegExp(search, 'i') },
        { tags: new RegExp(search, 'i') },
      ];
    }

    const [blogs, total] = await Promise.all([
      Blog.find(query)
        .select('-__v')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('author', 'username profilePic'),
      Blog.countDocuments(query),
    ]);

    res.json({
      blogs: blogs.map((b) => ({
        ...b.toObject(),
        author: b.author ? { username: b.author.username, profilePic: b.author.profilePic } : undefined,
      })),
      pagination: {
        total,
        currentPage: page,
        totalPages: Math.ceil(total / limit) || 1,
        hasNext: skip + blogs.length < total,
        hasPrev: page > 1,
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch blogs' });
  }
};

exports.getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug }).populate('author', 'username profilePic');
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    res.json({ blog });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch blog' });
  }
};

exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'username profilePic');
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json({ blog });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch blog' });
  }
};

exports.createBlog = async (req, res) => {
  try {
    const author = req.user;
    let { title, content, tags = [], featuredImage } = req.body;

    // Coerce tags to array of strings
    if (!Array.isArray(tags)) {
      if (typeof tags === 'string') {
        tags = tags
          .split(',')
          .map((t) => t.trim())
          .filter((t) => t.length > 0);
      } else {
        tags = [];
      }
    }

    const blog = await Blog.create({
      title,
      content,
      tags,
      featuredImage,
      author: author._id,
      authorName: author.username,
      authorProfilePic: author.profilePic,
      isPublished: true,
    });

    res.status(201).json({ blog });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const firstKey = Object.keys(err.errors)[0];
      return res.status(400).json({ message: err.errors[firstKey]?.message || 'Validation failed' });
    }
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Duplicate value for unique field', detail: err.keyValue });
    }
    res.status(500).json({ message: 'Failed to create blog' });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (String(blog.author) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    let { title, content, tags, featuredImage, isPublished } = req.body;
    if (title) blog.title = title;
    if (content) blog.content = content;
    if (tags !== undefined) {
      blog.tags = Array.isArray(tags)
        ? tags
        : typeof tags === 'string'
          ? tags.split(',').map((t) => t.trim()).filter((t) => t.length > 0)
          : [];
    }
    if (featuredImage !== undefined) blog.featuredImage = featuredImage;
    if (typeof isPublished === 'boolean') blog.isPublished = isPublished;

    await blog.save();
    res.json({ blog });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const firstKey = Object.keys(err.errors)[0];
      return res.status(400).json({ message: err.errors[firstKey]?.message || 'Validation failed' });
    }
    res.status(500).json({ message: 'Failed to update blog' });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (String(blog.author) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await blog.deleteOne();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete blog' });
  }
};

exports.toggleLike = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    const userId = String(req.user._id);
    const hasLiked = blog.likes.some((id) => String(id) === userId);
    if (hasLiked) {
      blog.likes = blog.likes.filter((id) => String(id) !== userId);
    } else {
      blog.likes.push(req.user._id);
    }
    await blog.save();

    res.json({ isLiked: !hasLiked, likeCount: blog.likes.length });
  } catch (err) {
    res.status(500).json({ message: 'Failed to toggle like' });
  }
};

exports.addComment = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'username profilePic');
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    const { text } = req.body;
    if (!text || !text.trim()) return res.status(400).json({ message: 'Comment required' });

    const newComment = {
      user: req.user._id,
      username: req.user.username,
      userProfilePic: req.user.profilePic,
      text: text.trim(),
    };

    blog.comments.push(newComment);
    await blog.save();

    res.status(201).json({ comment: blog.comments[blog.comments.length - 1] });
  } catch (err) {
    res.status(500).json({ message: 'Failed to add comment' });
  }
};

exports.getBlogsByUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const blogs = await Blog.find({ author: userId }).sort({ createdAt: -1 });
    res.json({ blogs });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user blogs' });
  }
};
