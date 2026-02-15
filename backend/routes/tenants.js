import express from 'express';
import { databases, DATABASE_ID, COLLECTIONS } from '../config/appwrite.js';
import { ID, Query } from 'node-appwrite';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get all tenants
router.get('/', authenticate, async (req, res) => {
  try {
    const { status, property_id } = req.query;
    const queries = [];

    if (status) queries.push(Query.equal('status', status));
    if (property_id) queries.push(Query.equal('property_id', property_id));

    const tenants = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.TENANTS,
      queries
    );

    res.json({
      success: true,
      data: tenants.documents,
      total: tenants.total
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Create tenant
router.post('/', authenticate, async (req, res) => {
  try {
    const tenantData = {
      ...req.body,
      status: 'active',
      created_at: new Date().toISOString()
    };

    const tenant = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.TENANTS,
      ID.unique(),
      tenantData
    );

    // Update unit status to occupied
    const unitCollection = req.body.unit_type === 'house' ? COLLECTIONS.HOUSES : COLLECTIONS.FLATS;
    await databases.updateDocument(
      DATABASE_ID,
      unitCollection,
      req.body.unit_id,
      {
        status: 'occupied',
        tenant_id: tenant.$id
      }
    );

    res.status(201).json({
      success: true,
      message: 'Tenant created successfully',
      data: tenant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get tenant by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const tenant = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.TENANTS,
      req.params.id
    );

    res.json({
      success: true,
      data: tenant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update tenant
router.put('/:id', authenticate, async (req, res) => {
  try {
    const tenant = await databases.updateDocument(
      DATABASE_ID,
      COLLECTIONS.TENANTS,
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      message: 'Tenant updated successfully',
      data: tenant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete tenant
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const tenant = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.TENANTS,
      req.params.id
    );

    // Update unit status to available
    const unitCollection = tenant.unit_type === 'house' ? COLLECTIONS.HOUSES : COLLECTIONS.FLATS;
    await databases.updateDocument(
      DATABASE_ID,
      unitCollection,
      tenant.unit_id,
      {
        status: 'available',
        tenant_id: null
      }
    );

    await databases.deleteDocument(
      DATABASE_ID,
      COLLECTIONS.TENANTS,
      req.params.id
    );

    res.json({
      success: true,
      message: 'Tenant deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
