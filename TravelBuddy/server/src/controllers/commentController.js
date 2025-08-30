import Comment from '../models/Comment.js';

export const getComments = async (req, res) => {
  try {
    const { activityId } = req.params;
    const comments = await Comment.find({ activityId })
      .populate('userId', 'username')
      .sort({ createdAt: 1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
};

export const addComment = async (req, res) => {
  try {
    const { activityId } = req.params;
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message required' });

    const comment = await Comment.create({ activityId, userId: req.user.id, message });
    const populated = await comment.populate('userId', 'username');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add comment' });
  }
};
