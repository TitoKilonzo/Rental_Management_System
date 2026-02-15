import express from 'express';
import { databases, DATABASE_ID, COLLECTIONS } from '../config/appwrite.js';
import { ID, Query } from 'node-appwrite';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get all SMS campaigns
router.get('/', authenticate, async (req, res) => {
  try {
    const campaigns = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.SMS_CAMPAIGNS,
      [Query.orderDesc('created_at')]
    );

    res.json({
      success: true,
      data: campaigns.documents
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create SMS campaign
router.post('/', authenticate, async (req, res) => {
  try {
    const {
      name,
      message,
      recipient_type,
      recipient_filter,
      scheduled_time
    } = req.body;

    const campaign = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.SMS_CAMPAIGNS,
      ID.unique(),
      {
        name,
        message,
        recipient_type,
        recipient_filter: recipient_filter || '',
        status: scheduled_time ? 'scheduled' : 'draft',
        scheduled_time: scheduled_time || null,
        sent_count: 0,
        created_by: req.user.userId,
        created_at: new Date().toISOString()
      }
    );

    res.status(201).json({
      success: true,
      message: 'SMS campaign created successfully',
      data: campaign
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Send SMS campaign
router.post('/:id/send', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { source_type } = req.body; // 'own' or 'all'

    // Get campaign
    const campaign = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.SMS_CAMPAIGNS,
      id
    );

    // Get recipients based on campaign type
    let recipients = [];
    
    if (campaign.recipient_type === 'all') {
      const tenants = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.TENANTS,
        [Query.equal('status', 'active')]
      );
      recipients = tenants.documents;
    } else if (campaign.recipient_type === 'house') {
      const tenants = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.TENANTS,
        [
          Query.equal('status', 'active'),
          Query.equal('unit_type', 'house')
        ]
      );
      recipients = tenants.documents;
    } else if (campaign.recipient_type === 'flat') {
      const tenants = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.TENANTS,
        [
          Query.equal('status', 'active'),
          Query.equal('unit_type', 'flat')
        ]
      );
      recipients = tenants.documents;
    }

    // Send SMS to each recipient
    // In production, integrate with SMS gateway (e.g., Africa's Talking)
    const sentMessages = [];
    
    for (const tenant of recipients) {
      const messageRecord = await databases.createDocument(
        DATABASE_ID,
        COLLECTIONS.MESSAGES,
        ID.unique(),
        {
          sender_id: req.user.userId,
          recipient_id: tenant.$id,
          recipient_type: 'tenant',
          subject: campaign.name,
          message: campaign.message,
          type: 'sms',
          status: 'sent',
          created_at: new Date().toISOString()
        }
      );
      
      sentMessages.push(messageRecord);
    }

    // Update campaign status
    await databases.updateDocument(
      DATABASE_ID,
      COLLECTIONS.SMS_CAMPAIGNS,
      id,
      {
        status: 'sent',
        sent_count: sentMessages.length
      }
    );

    res.json({
      success: true,
      message: `SMS campaign sent to ${sentMessages.length} recipients`,
      data: {
        sent_count: sentMessages.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get campaign by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const campaign = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.SMS_CAMPAIGNS,
      req.params.id
    );

    res.json({
      success: true,
      data: campaign
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete campaign
router.delete('/:id', authenticate, async (req, res) => {
  try {
    await databases.deleteDocument(
      DATABASE_ID,
      COLLECTIONS.SMS_CAMPAIGNS,
      req.params.id
    );

    res.json({
      success: true,
      message: 'Campaign deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
