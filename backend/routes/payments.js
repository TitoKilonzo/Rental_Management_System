import express from 'express';
import { databases, DATABASE_ID, COLLECTIONS } from '../config/appwrite.js';
import { ID } from 'node-appwrite';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const payments = await databases.listDocuments(DATABASE_ID, COLLECTIONS.PAYMENTS);
    res.json({ success: true, data: payments.documents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const payment = await databases.createDocument(
      DATABASE_ID, COLLECTIONS.PAYMENTS, ID.unique(),
      { ...req.body, created_at: new Date().toISOString() }
    );
    res.status(201).json({ success: true, data: payment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
