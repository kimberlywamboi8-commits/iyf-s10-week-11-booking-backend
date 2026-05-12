const express = require('express');
const router = express.Router();
const { getAllPosts, createPost } = require('../controllers/postsController');
const { protect } = require('../middleware/auth');

router.get('/', getAllPosts);
router.post('/', protect, createPost);

module.exports = router;