import express from 'express';
import { databases, DATABASE_ID, COLLECTIONS } from '../config/appwrite.js';
import { ID, Query } from 'node-appwrite';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const properties = await databases.listDocuments(DATABASE_ID, COLLECTIONS.PROPERTIES);
    res.json({ success: true, data: properties.documents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const property = await databases.createDocument(
      DATABASE_ID, COLLECTIONS.PROPERTIES, ID.unique(),
      { ...req.body, created_at: new Date().toISOString() }
    );
    res.status(201).json({ success: true, data: property });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/:id', authenticate, async (req, res) => {
  try {
    const property = await databases.getDocument(DATABASE_ID, COLLECTIONS.PROPERTIES, req.params.id);
    res.json({ success: true, data: property });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/:id/units', authenticate, async (req, res) => {
  try {
    const houses = await databases.listDocuments(DATABASE_ID, COLLECTIONS.HOUSES, 
      [Query.equal('property_id', req.params.id)]);
    const flats = await databases.listDocuments(DATABASE_ID, COLLECTIONS.FLATS,
      [Query.equal('property_id', req.params.id)]);
    
    res.json({ success: true, data: { houses: houses.documents, flats: flats.documents } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
