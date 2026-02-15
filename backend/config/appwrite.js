import { Client, Databases, Account, Storage, Users } from 'node-appwrite';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Appwrite Client
const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY); 

// Initialize Services
export const databases = new Databases(client);
export const account = new Account(client);
export const storage = new Storage(client);
export const users = new Users(client);

// Database and Collection IDs
export const DATABASE_ID = process.env.APPWRITE_DATABASE_ID;

export const COLLECTIONS = {
  PROPERTIES: 'properties',
  TENANTS: 'tenants',
  EMPLOYEES: 'employees',
  PAYMENTS: 'payments',
  WATER_BILLS: 'water_bills',
  MESSAGES: 'messages',
  SMS_CAMPAIGNS: 'sms_campaigns',
  PAYMENT_ALLOCATIONS: 'payment_allocations',
  HOUSES: 'houses',
  FLATS: 'flats'
};

// Database Schema Setup Function
export const setupDatabase = async () => {
  try {
    console.log('Setting up Appwrite database schema...');
    
    // This is a reference schema - you'll need to create these collections in Appwrite Dashboard
    const schema = {
      properties: {
        name: 'string',
        location: 'string',
        type: 'string', // house/flat/apartment
        total_units: 'integer',
        description: 'string',
        image_url: 'string',
        created_at: 'datetime',
        updated_at: 'datetime'
      },
      houses: {
        property_id: 'string',
        house_number: 'string',
        rent_amount: 'double',
        status: 'string', // available/occupied/maintenance
        tenant_id: 'string',
        bedrooms: 'integer',
        bathrooms: 'integer',
        created_at: 'datetime'
      },
      flats: {
        property_id: 'string',
        flat_number: 'string',
        rent_amount: 'double',
        status: 'string',
        tenant_id: 'string',
        floor: 'integer',
        created_at: 'datetime'
      },
      tenants: {
        name: 'string',
        email: 'string',
        phone: 'string',
        id_number: 'string',
        property_id: 'string',
        unit_id: 'string',
        unit_type: 'string', // house/flat
        rent_amount: 'double',
        deposit_amount: 'double',
        lease_start: 'datetime',
        lease_end: 'datetime',
        status: 'string', // active/inactive
        created_at: 'datetime'
      },
      employees: {
        name: 'string',
        email: 'string',
        phone: 'string',
        role: 'string', // admin/manager/staff
        user_id: 'string',
        created_at: 'datetime'
      },
      payments: {
        tenant_id: 'string',
        amount: 'double',
        payment_date: 'datetime',
        payment_method: 'string', // mpesa/bank/cash
        reference_number: 'string',
        month: 'string',
        year: 'integer',
        status: 'string', // completed/pending
        created_at: 'datetime'
      },
      water_bills: {
        property_id: 'string',
        unit_id: 'string',
        tenant_id: 'string',
        previous_reading: 'double',
        current_reading: 'double',
        units_consumed: 'double',
        rate_per_unit: 'double',
        amount: 'double',
        month: 'string',
        year: 'integer',
        status: 'string', // paid/unpaid
        created_at: 'datetime'
      },
      messages: {
        sender_id: 'string',
        recipient_id: 'string',
        recipient_type: 'string', // tenant/all/house/flat
        subject: 'string',
        message: 'string',
        type: 'string', // sms/email/notification
        status: 'string', // sent/pending/failed
        created_at: 'datetime'
      },
      sms_campaigns: {
        name: 'string',
        message: 'string',
        recipient_type: 'string', // all/house/flat/custom
        recipient_filter: 'string',
        status: 'string', // draft/sent/scheduled
        scheduled_time: 'datetime',
        sent_count: 'integer',
        created_by: 'string',
        created_at: 'datetime'
      },
      payment_allocations: {
        payment_id: 'string',
        tenant_id: 'string',
        allocation_type: 'string', // rent/water/deposit
        amount: 'double',
        month: 'string',
        year: 'integer',
        created_at: 'datetime'
      }
    };

    console.log('Database schema reference created. Please create collections in Appwrite Dashboard.');
    console.log('Collections needed:', Object.keys(schema));
    
    return schema;
  } catch (error) {
    console.error('Error setting up database:', error);
    throw error;
  }
};

export default client;
