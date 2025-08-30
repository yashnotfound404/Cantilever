import Activity from '../models/Activity.js';

export const createActivity = async (req, res) => {
  try {
    const { title, description, datetime, location, participantLimit } = req.body;
    if (!title || !datetime || !location?.lat || !location?.lng) {
      return res.status(400).json({ error: 'title, datetime, and location(lat,lng) are required' });
    }
    const activity = await Activity.create({
      title,
      description,
      datetime,
      location,
      participantLimit: participantLimit || 10,
      participants: [req.user.id],
      owner: req.user.id,
    });
    res.status(201).json(activity);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create activity' });
  }
};

export const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find().populate('participants', 'username');
    res.json(activities);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
};

export const getActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id).populate('participants', 'username');
    if (!activity) return res.status(404).json({ error: 'Activity not found' });
    res.json(activity);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch activity' });
  }
};

export const updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) return res.status(404).json({ error: 'Activity not found' });
    if (String(activity.owner) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    const { title, description, datetime, location, participantLimit } = req.body;
    if (title !== undefined) activity.title = title;
    if (description !== undefined) activity.description = description;
    if (datetime !== undefined) activity.datetime = datetime;
    if (location !== undefined) activity.location = location;
    if (participantLimit !== undefined) activity.participantLimit = participantLimit;

    await activity.save();
    res.json(activity);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update activity' });
  }
};

export const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) return res.status(404).json({ error: 'Activity not found' });
    if (String(activity.owner) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    await activity.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete activity' });
  }
};

export const joinActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);
    if (!activity) return res.status(404).json({ error: 'Activity not found' });

    const already = activity.participants.some((p) => String(p) === req.user.id);
    if (already) return res.status(400).json({ error: 'Already joined' });

    if (activity.participants.length >= activity.participantLimit) {
      return res.status(400).json({ error: 'Activity full' });
    }

    activity.participants.push(req.user.id);
    await activity.save();
    res.json(activity);
  } catch (err) {
    res.status(500).json({ error: 'Failed to join activity' });
  }
};
