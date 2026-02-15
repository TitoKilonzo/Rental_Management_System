import express from 'express';
import { databases, DATABASE_ID, COLLECTIONS } from '../config/appwrite.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const employees = await databases.listDocuments(DATABASE_ID, COLLECTIONS.EMPLOYEES);
    res.json({ success: true, data: employees.documents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
