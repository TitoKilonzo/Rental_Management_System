#!/bin/bash

echo "========================================="
echo "T Rental Management System Setup"
echo "========================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Backend Setup
echo "📦 Setting up backend..."
cd backend

if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠️  Please edit backend/.env with your Appwrite credentials"
fi

echo "Installing backend dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Backend dependency installation failed"
    exit 1
fi

echo "✅ Backend setup complete"
echo ""

# Frontend Setup
echo "📦 Setting up frontend..."
cd ../frontend

if [ ! -f .env.local ]; then
    echo "Creating .env.local file..."
    echo "VITE_API_URL=http://localhost:5000/api" > .env.local
fi

echo "Installing frontend dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Frontend dependency installation failed"
    exit 1
fi

echo "✅ Frontend setup complete"
echo ""

# Final Instructions
cd ..
echo "========================================="
echo "✨ Setup Complete!"
echo "========================================="
echo ""
echo "Next steps:"
echo ""
echo "1. Set up Appwrite:"
echo "   - Go to https://cloud.appwrite.io"
echo "   - Create a new project"
echo "   - Create a database named 'T_rental_db'"
echo "   - Create the required collections (see README.md)"
echo ""
echo "2. Configure backend:"
echo "   - Edit backend/.env with your Appwrite credentials"
echo ""
echo "3. Start the development servers:"
echo "   Backend:  cd backend && npm run dev"
echo "   Frontend: cd frontend && npm run dev"
echo ""
echo "4. Access the application:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:5000"
echo ""
echo "For detailed instructions, see README.md"
echo "========================================="
