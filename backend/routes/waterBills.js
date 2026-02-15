import express from 'express';
import { databases, DATABASE_ID, COLLECTIONS } from '../config/appwrite.js';
import { ID } from 'node-appwrite';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const bills = await databases.listDocuments(DATABASE_ID, COLLECTIONS.WATER_BILLS);
    res.json({ success: true, data: bills.documents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const { previous_reading, current_reading, rate_per_unit } = req.body;
    const units_consumed = current_reading - previous_reading;
    const amount = units_consumed * rate_per_unit;
    
    const bill = await databases.createDocument(
      DATABASE_ID, COLLECTIONS.WATER_BILLS, ID.unique(),
      { ...req.body, units_consumed, amount, created_at: new Date().toISOString() }
    );
    res.status(201).json({ success: true, data: bill });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
