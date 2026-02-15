# Deployment Guide

## Quick Deploy Options

### 1. Deploy to Vercel (Frontend) + Railway (Backend)

#### Frontend (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to frontend
cd frontend

# Deploy
vercel

# Set environment variable
vercel env add VITE_API_URL
```

#### Backend (Railway)
1. Go to https://railway.app
2. Connect your GitHub repository
3. Select the `backend` folder
4. Add environment variables in Railway dashboard
5. Deploy

### 2. Deploy to Render (Full Stack)

#### Backend
1. Go to https://render.com
2. New > Web Service
3. Connect repository
4. Root Directory: `backend`
5. Build Command: `npm install`
6. Start Command: `npm start`
7. Add environment variables

#### Frontend
1. New > Static Site
2. Connect repository
3. Root Directory: `frontend`
4. Build Command: `npm run build`
5. Publish Directory: `dist`
6. Add environment variable: `VITE_API_URL`

### 3. Docker Deployment

```bash
# Build backend
cd backend
docker build -t t-backend .

# Build frontend
cd frontend
docker build -t t-frontend .

# Run with docker-compose
docker-compose up -d
```

## Production Checklist

- [ ] Set strong JWT_SECRET
- [ ] Configure CORS for production domain
- [ ] Set up SSL/HTTPS
- [ ] Configure Appwrite production database
- [ ] Set up SMS provider
- [ ] Enable error logging (e.g., Sentry)
- [ ] Set up database backups
- [ ] Configure CDN for static assets
- [ ] Set up monitoring (e.g., New Relic, Datadog)
- [ ] Test all features in production
- [ ] Set up CI/CD pipeline
