const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { getUserProfile, updateProfile, followUser, getFollowers, getFollowing } = require('../controllers/userController');

router.get('/:username', getUserProfile);
router.put('/profile', auth, updateProfile);
router.post('/:userId/follow', auth, followUser);
router.get('/:userId/followers', getFollowers);
router.get('/:userId/following', getFollowing);

module.exports = router;
