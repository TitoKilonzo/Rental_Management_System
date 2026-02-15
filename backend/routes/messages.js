import express from 'express';
import { databases, DATABASE_ID, COLLECTIONS } from '../config/appwrite.js';
import { ID } from 'node-appwrite';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const messages = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES);
    res.json({ success: true, data: messages.documents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const message = await databases.createDocument(
      DATABASE_ID, COLLECTIONS.MESSAGES, ID.unique(),
      { ...req.body, sender_id: req.user.userId, created_at: new Date().toISOString() }
    );
    res.status(201).json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
