import express from 'express';
import { databases, DATABASE_ID, COLLECTIONS } from '../config/appwrite.js';
import { Query } from 'node-appwrite';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/stats', authenticate, async (req, res) => {
  try {
    const [properties, tenants, payments, messages] = await Promise.all([
      databases.listDocuments(DATABASE_ID, COLLECTIONS.PROPERTIES),
      databases.listDocuments(DATABASE_ID, COLLECTIONS.TENANTS, [Query.equal('status', 'active')]),
      databases.listDocuments(DATABASE_ID, COLLECTIONS.PAYMENTS),
      databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES)
    ]);

    const totalRevenue = payments.documents.reduce((sum, p) => sum + (p.amount || 0), 0);

    res.json({
      success: true,
      data: {
        total_properties: properties.total,
        active_tenants: tenants.total,
        total_payments: payments.total,
        total_revenue: totalRevenue,
        recent_messages: messages.documents.slice(0, 5)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
