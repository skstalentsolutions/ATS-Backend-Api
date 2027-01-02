// server/controllers/notificationController.js
import Notification from "../models/Notification.js";

// Reusable helper: kisi bhi controller (Candidate, Interview, Offer) se call karein
export const pushNotification = async ({
  title,
  message,
  subMessage = "",
  type = "system",
  tag = "",
  isImportant = false,
  details = {},
  recruiter = "",
  recruiterEmail = "",
  recruiterId = "",
}) => {
  try {
    return await Notification.create({
      title,
      message,
      description: message,
      subMessage,
      type,
      tag,
      isImportant,
      details,
      recruiter,
      recruiterEmail,
      recruiterId,
    });
  } catch (err) {
    console.error("Push notification error:", err.message);
    return null;
  }
};

// GET /api/notifications
export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 }).limit(200);
    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch notifications", error: err.message });
  }
};

// POST /api/notifications
export const createNotification = async (req, res) => {
  try {
    const notif = await Notification.create({
      ...req.body,
      description: req.body.description || req.body.message || "",
    });
    res.status(201).json(notif);
  } catch (err) {
    res.status(400).json({ message: "Failed to create notification", error: err.message });
  }
};

// PUT /api/notifications/mark-all-read
export const markAllRead = async (req, res) => {
  try {
    await Notification.updateMany({ isRead: false }, { $set: { isRead: true } });
    res.status(200).json({ message: "All notifications marked as read" });
  } catch (err) {
    res.status(500).json({ message: "Failed to mark all as read", error: err.message });
  }
};

// PUT /api/notifications/:id/read
export const toggleRead = async (req, res) => {
  try {
    const notif = await Notification.findById(req.params.id);
    if (!notif) return res.status(404).json({ message: "Notification not found" });

    notif.isRead =
      typeof req.body.isRead === "boolean" ? req.body.isRead : !notif.isRead;
    await notif.save();

    res.status(200).json(notif);
  } catch (err) {
    res.status(500).json({ message: "Failed to update read status", error: err.message });
  }
};

// PUT /api/notifications/:id (Important/Star & general updates)
export const updateNotification = async (req, res) => {
  try {
    const updated = await Notification.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Notification not found" });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: "Failed to update notification", error: err.message });
  }
};

// DELETE /api/notifications/:id
export const deleteNotification = async (req, res) => {
  try {
    const deleted = await Notification.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Notification not found" });
    res.status(200).json({ message: "Notification deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete notification", error: err.message });
  }
};
