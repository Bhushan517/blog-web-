const router = require('express').Router();
const { auth, optionalAuth } = require('../middleware/auth');
const {
  getBlogs,
  getBlogBySlug,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  toggleLike,
  addComment,
  getBlogsByUser,
} = require('../controllers/blogController');

router.get('/', optionalAuth, getBlogs);
router.get('/id/:id', optionalAuth, getBlogById);
router.get('/:slug', optionalAuth, getBlogBySlug);
router.post('/', auth, createBlog);
router.put('/:id', auth, updateBlog);
router.delete('/:id', auth, deleteBlog);
router.post('/:id/like', auth, toggleLike);
router.post('/:id/comment', auth, addComment);
router.get('/user/:userId', optionalAuth, getBlogsByUser);

module.exports = router;
