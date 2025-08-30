import User from '../models/User.js';

// Simple public list of users with coordinates for map (no sensitive fields)
export const listUsers = async (req, res) => {
  try {
    const users = await User.find({ 'location.lat': { $ne: null }, 'location.lng': { $ne: null } })
      .select('username destination location');
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};
