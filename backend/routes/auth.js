import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { databases, DATABASE_ID, COLLECTIONS, users } from '../config/appwrite.js';
import { ID, Query } from 'node-appwrite';

const router = express.Router();

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { email, password, name, role = 'staff' } = req.body;

    // Create user in Appwrite Auth
    const user = await users.create(
      ID.unique(),
      email,
      undefined, // phone (optional)
      password,
      name
    );

    // Create employee record
    const employee = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.EMPLOYEES,
      ID.unique(),
      {
        name,
        email,
        role,
        user_id: user.$id,
        created_at: new Date().toISOString()
      }
    );

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        userId: user.$id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Registration failed'
    });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Get employee by email
    const employeeList = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.EMPLOYEES,
      [Query.equal('email', email)]
    );

    if (employeeList.documents.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const employee = employeeList.documents[0];

    // In production, verify password with Appwrite Session
    // For now, generate JWT token
    const token = jwt.sign(
      {
        userId: employee.user_id,
        email: employee.email,
        role: employee.role
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: employee.$id,
          name: employee.name,
          email: employee.email,
          role: employee.role
        }
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(400).json({
      success: false,
      message: 'Login failed'
    });
  }
});

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const employeeList = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.EMPLOYEES,
      [Query.equal('email', decoded.email)]
    );

    if (employeeList.documents.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const employee = employeeList.documents[0];

    res.json({
      success: true,
      data: {
        id: employee.$id,
        name: employee.name,
        email: employee.email,
        role: employee.role
      }
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
});

export default router;
