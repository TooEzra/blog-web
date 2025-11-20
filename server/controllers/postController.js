import Post from '../models/Post.js';

export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }).populate('author', 'name');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createPost = async (req, res) => {
  try {
    const { title, content, image } = req.body;
    if (!req.user) return res.status(401).json({ message: 'Not authorized' });

    const post = await Post.create({
      title,
      content,
      image: image || '',
      author: req.user.id
    });

    const populatedPost = await Post.findById(post._id).populate('author', 'name');
    res.status(201).json(populatedPost);
  } catch (err) {
    console.error('Create Post Error:', err);
    res.status(500).json({ message: 'Post creation failed', error: err.message });
  }
};
