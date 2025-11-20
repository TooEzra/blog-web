import express from 'express';
import { getPosts, createPost } from '../controllers/postController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getPosts);
router.post('/', protect, createPost);  // ← THIS WAS MISSING protect BEFORE!!

export default router;
