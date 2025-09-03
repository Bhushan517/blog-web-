const User = require('../models/User');
const Blog = require('../models/Blog');

exports.getUserProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const blogs = await Blog.find({ author: user._id }).sort({ createdAt: -1 });
    res.json({ user: user.toJSONSafe(), blogs });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const updates = ['username', 'bio', 'profilePic'];
    updates.forEach((field) => {
      if (req.body[field] !== undefined) req.user[field] = req.body[field];
    });
    await req.user.save();
    res.json({ user: req.user.toJSONSafe() });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update profile' });
  }
};

exports.followUser = async (req, res) => {
  try {
    const targetId = req.params.userId;
    if (String(targetId) === String(req.user._id)) {
      return res.status(400).json({ message: 'Cannot follow yourself' });
    }

    const target = await User.findById(targetId);
    if (!target) return res.status(404).json({ message: 'User not found' });

    const isFollowing = req.user.following.some((id) => String(id) === String(targetId));
    if (isFollowing) {
      req.user.following = req.user.following.filter((id) => String(id) !== String(targetId));
      target.followers = target.followers.filter((id) => String(id) !== String(req.user._id));
    } else {
      req.user.following.push(target._id);
      target.followers.push(req.user._id);
    }

    await Promise.all([req.user.save(), target.save()]);

    res.json({ isFollowing: !isFollowing });
  } catch (err) {
    res.status(500).json({ message: 'Failed to follow user' });
  }
};

exports.getFollowers = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate('followers', 'username profilePic');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ followers: user.followers });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch followers' });
  }
};

exports.getFollowing = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate('following', 'username profilePic');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ following: user.following });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch following' });
  }
};
