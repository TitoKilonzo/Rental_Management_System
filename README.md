# T Rental Management System

A modern, full-stack rental property management system built with React, Node.js, and Appwrite.

![T Rental](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🌟 Features

### Property Management
- ✅ Manage multiple properties (houses and flats)
- ✅ Track property details, locations, and units
- ✅ Real-time occupancy status

### Tenant Management
- ✅ Complete tenant profiles with contact information
- ✅ Lease tracking and management
- ✅ Deposit and rent amount records
- ✅ Active/Inactive tenant status

### Billing & Payments
- ✅ Payment recording and tracking
- ✅ Water bill management with meter readings
- ✅ Payment allocation system
- ✅ Payment history and reports

### Communication
- ✅ **SMS Campaign Dashboard** - Send bulk SMS to tenants
- ✅ Multiple campaign types:
  - Send from own source
  - Send to all tenants
  - Send to houses only
  - Send to flats only
- ✅ Message history and tracking
- ✅ Real-time message status

### Analytics & Reports
- ✅ Dashboard with key metrics
- ✅ Revenue tracking
- ✅ Tenant statistics
- ✅ Payment reports

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Next-generation frontend tooling
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Zustand** - State management
- **React Query** - Server state management
- **Axios** - HTTP client
- **React Hook Form** - Form management
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **Appwrite** - Backend-as-a-Service
- **JWT** - Authentication
- **Helmet** - Security middleware
- **Morgan** - HTTP logger
- **CORS** - Cross-origin resource sharing

### Database
- **Appwrite Database** - NoSQL database with real-time capabilities

## 📋 Prerequisites

- Node.js 18+ and npm
- Appwrite account (cloud or self-hosted)
- Git

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd T-rental-system
```

### 2. Setup Appwrite

#### Option A: Appwrite Cloud (Recommended)

1. Go to [cloud.appwrite.io](https://cloud.appwrite.io)
2. Create a new project
3. Note your Project ID
4. Generate an API key with full permissions

#### Option B: Self-Hosted Appwrite

```bash
docker run -d \
  --name appwrite \
  --restart unless-stopped \
  --publish 80:80 \
  --publish 443:443 \
  --volume appwrite-data:/storage \
  appwrite/appwrite:latest
```

### 3. Create Appwrite Database Collections

In your Appwrite console, create a database named `t_rental_db` and create the following collections:

#### Collections Schema:

**properties**
- name (string)
- location (string)
- type (string)
- total_units (integer)
- description (string)
- image_url (string)
- created_at (datetime)

**houses**
- property_id (string)
- house_number (string)
- rent_amount (double)
- status (string)
- tenant_id (string)
- bedrooms (integer)
- bathrooms (integer)
- created_at (datetime)

**flats**
- property_id (string)
- flat_number (string)
- rent_amount (double)
- status (string)
- tenant_id (string)
- floor (integer)
- created_at (datetime)

**tenants**
- name (string)
- email (string)
- phone (string)
- id_number (string)
- property_id (string)
- unit_id (string)
- unit_type (string)
- rent_amount (double)
- deposit_amount (double)
- lease_start (datetime)
- lease_end (datetime)
- status (string)
- created_at (datetime)

**payments**
- tenant_id (string)
- amount (double)
- payment_date (datetime)
- payment_method (string)
- reference_number (string)
- month (string)
- year (integer)
- status (string)
- created_at (datetime)

**water_bills**
- property_id (string)
- unit_id (string)
- tenant_id (string)
- previous_reading (double)
- current_reading (double)
- units_consumed (double)
- rate_per_unit (double)
- amount (double)
- month (string)
- year (integer)
- status (string)
- created_at (datetime)

**messages**
- sender_id (string)
- recipient_id (string)
- recipient_type (string)
- subject (string)
- message (string)
- type (string)
- status (string)
- created_at (datetime)

**sms_campaigns**
- name (string)
- message (string)
- recipient_type (string)
- recipient_filter (string)
- status (string)
- scheduled_time (datetime)
- sent_count (integer)
- created_by (string)
- created_at (datetime)

**employees**
- name (string)
- email (string)
- phone (string)
- role (string)
- user_id (string)
- created_at (datetime)

### 4. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your Appwrite credentials
nano .env
```

Update the `.env` file:
```env
APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=your_project_id_here
APPWRITE_API_KEY=your_api_key_here
APPWRITE_DATABASE_ID=t_rental_db

PORT=5000
JWT_SECRET=your_random_secret_key_here
JWT_EXPIRE=7d

FRONTEND_URL=http://localhost:5173
```

```bash
# Start the server
npm run dev
```

Server will start on http://localhost:5000

### 5. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5000/api" > .env.local

# Start the development server
npm run dev
```

Frontend will start on http://localhost:5173

## 👤 Default Login

After setting up, you need to create a user account:

```bash
# Use the API or Appwrite console to create an employee
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@rental.com",
    "password": "Admin123!",
    "name": "Admin User",
    "role": "admin"
  }'
```

Then login with:
- Email: admin@rental.com
- Password: Admin123!

## 📱 SMS Integration

To enable SMS functionality, integrate with an SMS gateway:

### Recommended SMS Providers for Kenya:
1. **Africa's Talking** - https://africastalking.com
2. **Twilio** - https://www.twilio.com
3. **Infobip** - https://www.infobip.com

Update the SMS integration in `backend/routes/smsCampaigns.js`:

```javascript
// Example: Africa's Talking Integration
const africastalking = require('africastalking')({
  apiKey: process.env.SMS_API_KEY,
  username: 'sandbox' // or your username
});

const sms = africastalking.SMS;

// In the send function:
const result = await sms.send({
  to: tenant.phone,
  message: campaign.message,
  from: process.env.SMS_SENDER_ID
});
```

## 🔧 Configuration

### Backend Configuration
Edit `backend/.env`:
- `APPWRITE_*` - Appwrite credentials
- `PORT` - Server port
- `JWT_SECRET` - Secret for JWT tokens
- `SMS_API_KEY` - Your SMS provider API key
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend Configuration
Edit `frontend/.env.local`:
- `VITE_API_URL` - Backend API URL

## 📦 Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

The build output will be in `frontend/dist/`. Deploy this folder to your hosting service.

## 🚢 Deployment

### Backend Deployment Options:
- **Railway** - https://railway.app
- **Render** - https://render.com
- **DigitalOcean App Platform**
- **AWS EC2 / Elastic Beanstalk**
- **Heroku**

### Frontend Deployment Options:
- **Vercel** - https://vercel.com
- **Netlify** - https://netlify.com
- **Cloudflare Pages**
- **AWS S3 + CloudFront**

### Environment Variables for Production:

**Backend:**
```env
NODE_ENV=production
APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=<your-project-id>
APPWRITE_API_KEY=<your-api-key>
APPWRITE_DATABASE_ID=roberms_rental_db
JWT_SECRET=<strong-random-secret>
FRONTEND_URL=https://your-frontend-domain.com
```

**Frontend:**
```env
VITE_API_URL=https://your-backend-domain.com/api
```

## 📖 API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Properties
- `GET /api/properties` - Get all properties
- `POST /api/properties` - Create property
- `GET /api/properties/:id` - Get property by ID
- `GET /api/properties/:id/units` - Get property units

### Tenants
- `GET /api/tenants` - Get all tenants
- `POST /api/tenants` - Create tenant
- `PUT /api/tenants/:id` - Update tenant
- `DELETE /api/tenants/:id` - Delete tenant

### Payments
- `GET /api/payments` - Get all payments
- `POST /api/payments` - Record payment

### SMS Campaigns
- `GET /api/sms-campaigns` - Get all campaigns
- `POST /api/sms-campaigns` - Create campaign
- `POST /api/sms-campaigns/:id/send` - Send campaign

## 🎨 Customization

### Branding
Update colors in `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#0ea5e9', // Your primary color
    600: '#0284c7',
  },
  forest: {
    600: '#16a34a', // Your secondary color
  }
}
```

### Logo
Replace the logo in `frontend/src/components/Layout.jsx`

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Helmet for HTTP headers security
- CORS protection
- Input validation
- SQL injection prevention (via Appwrite)

## 🐛 Troubleshooting

### Backend won't start
- Check if Appwrite credentials are correct
- Verify Node.js version (18+)
- Check if port 5000 is available

### Frontend can't connect to backend
- Verify `VITE_API_URL` in `.env.local`
- Check if backend is running
- Verify CORS settings

### SMS not sending
- Check SMS provider API key
- Verify phone number format
- Check SMS provider balance

## 📄 License

MIT License - See LICENSE file for details

## 👥 Support

For issues and questions:
- Create an issue on GitHub
- Email: support@t.com

## 🙏 Acknowledgments

- React Team
- Appwrite Team
- TailwindCSS Team
- All open-source contributors

---

**Made with ❤️ for T Rental Management**
