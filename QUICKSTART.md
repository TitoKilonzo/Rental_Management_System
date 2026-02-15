# 🚀 Quick Start Guide

## Get Started in 5 Minutes

### Prerequisites
- ✅ Node.js 18+ installed
- ✅ npm installed
- ✅ Appwrite account (free at cloud.appwrite.io)

### Step 1: Run Setup Script

```bash
# Make script executable and run
chmod +x setup.sh
./setup.sh
```

### Step 2: Configure Appwrite

1. Visit https://cloud.appwrite.io
2. Create a new project
3. Copy your Project ID
4. Go to Settings > API Keys > Create API Key
5. Give it all permissions and copy the key

### Step 3: Update Backend Config

Edit `backend/.env`:

```env
APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=paste_your_project_id_here
APPWRITE_API_KEY=paste_your_api_key_here
APPWRITE_DATABASE_ID=roberms_rental_db

JWT_SECRET=change_this_to_random_string_min_32_chars
```

### Step 4: Create Database in Appwrite

1. In Appwrite Console, go to Databases
2. Click "Create Database"
3. Name it: `T_rental_db`
4. Click on the database
5. Create collections with these names (exact spelling):
   - properties
   - houses
   - flats
   - tenants
   - employees
   - payments
   - water_bills
   - messages
   - sms_campaigns
   - payment_allocations

For each collection, add these attributes based on the schema in README.md

**Quick Tip:** You can use Appwrite's Dashboard to import the schema automatically if you have the collection JSON.

### Step 5: Start the Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 6: Create Your First User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@rental.com",
    "password": "Admin123!",
    "name": "Admin User",
    "role": "admin"
  }'
```

### Step 7: Login

1. Open http://localhost:5173
2. Login with:
   - Email: admin@rental.com
   - Password: Admin123!

## 🎉 You're Ready!

You should now see the dashboard. Start by:
1. Adding a property
2. Adding tenants
3. Recording payments
4. Sending SMS campaigns

## 🆘 Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
lsof -i :5000

# Kill the process if needed
kill -9 <PID>
```

### Frontend won't start
```bash
# Check if port 5173 is in use
lsof -i :5173

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Can't connect to Appwrite
- Verify your Project ID and API Key
- Check if Appwrite endpoint is correct
- Ensure database name matches exactly

### Database collections error
- Make sure all 10 collections are created
- Check collection names match exactly (case-sensitive)
- Verify attributes are added as per schema

## 📚 Next Steps

- Read the full [README.md](README.md)
- Check [API_TESTING.md](API_TESTING.md) for API documentation
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment

## 💡 Tips

1. **Use the SMS Campaign Dashboard** - This is the main feature for bulk tenant communication
2. **Keep backups** - Export your Appwrite database regularly
3. **Secure your JWT_SECRET** - Use a strong random string in production
4. **Enable HTTPS** - Always use HTTPS in production

## 🎓 Learning Resources

- [Appwrite Documentation](https://appwrite.io/docs)
- [React Documentation](https://react.dev)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [Express Documentation](https://expressjs.com)

---

Need help? Create an issue on GitHub!
