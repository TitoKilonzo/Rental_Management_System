# T Rental API Testing Guide

## Setup

Base URL: `http://localhost:5000/api`

## Authentication Endpoints

### Register User
```bash
POST /auth/register
Content-Type: application/json

{
  "email": "admin@rental.com",
  "password": "Admin123!",
  "name": "Admin User",
  "role": "admin"
}
```

### Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "admin@rental.com",
  "password": "Admin123!"
}

# Response:
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "...",
      "name": "Admin User",
      "email": "admin@rental.com",
      "role": "admin"
    }
  }
}
```

### Get Current User
```bash
GET /auth/me
Authorization: Bearer <token>
```

## Properties

### Create Property
```bash
POST /properties
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Sunset Apartments",
  "location": "Westlands, Nairobi",
  "type": "apartment",
  "total_units": 24,
  "description": "Modern apartments with great amenities"
}
```

### Get All Properties
```bash
GET /properties
Authorization: Bearer <token>
```

## Tenants

### Create Tenant
```bash
POST /tenants
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+254712345678",
  "id_number": "12345678",
  "property_id": "<property_id>",
  "unit_id": "<unit_id>",
  "unit_type": "flat",
  "rent_amount": 25000,
  "deposit_amount": 50000,
  "lease_start": "2024-01-01",
  "lease_end": "2024-12-31"
}
```

### Get All Tenants
```bash
GET /tenants
Authorization: Bearer <token>

# With filters
GET /tenants?status=active&property_id=<property_id>
```

## Payments

### Record Payment
```bash
POST /payments
Authorization: Bearer <token>
Content-Type: application/json

{
  "tenant_id": "<tenant_id>",
  "amount": 25000,
  "payment_date": "2024-01-15",
  "payment_method": "mpesa",
  "reference_number": "QRX1234567",
  "month": "January",
  "year": 2024,
  "status": "completed"
}
```

## Water Bills

### Create Water Bill
```bash
POST /water-bills
Authorization: Bearer <token>
Content-Type: application/json

{
  "property_id": "<property_id>",
  "unit_id": "<unit_id>",
  "tenant_id": "<tenant_id>",
  "previous_reading": 150,
  "current_reading": 180,
  "rate_per_unit": 50,
  "month": "January",
  "year": 2024,
  "status": "unpaid"
}
```

## SMS Campaigns

### Create Campaign
```bash
POST /sms-campaigns
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Rent Reminder",
  "message": "Dear tenant, this is a reminder that rent is due on the 5th. Pay via M-Pesa Paybill 123456. Thank you.",
  "recipient_type": "all"
}
```

### Send Campaign
```bash
POST /sms-campaigns/<campaign_id>/send
Authorization: Bearer <token>
Content-Type: application/json

{
  "source_type": "own"
}
```

## Dashboard

### Get Statistics
```bash
GET /dashboard/stats
Authorization: Bearer <token>
```

## cURL Examples

### Complete Flow Example:

```bash
# 1. Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@rental.com",
    "password": "Admin123!",
    "name": "Admin User",
    "role": "admin"
  }'

# 2. Login
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@rental.com",
    "password": "Admin123!"
  }' | jq -r '.data.token')

# 3. Get Dashboard Stats
curl -X GET http://localhost:5000/api/dashboard/stats \
  -H "Authorization: Bearer $TOKEN"

# 4. Create Property
curl -X POST http://localhost:5000/api/properties \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Green Valley Apartments",
    "location": "Kilimani, Nairobi",
    "type": "apartment",
    "total_units": 20
  }'

# 5. Send SMS Campaign
curl -X POST http://localhost:5000/api/sms-campaigns \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Monthly Reminder",
    "message": "Rent payment reminder for this month",
    "recipient_type": "all"
  }'
```

## Testing with Postman

Import this collection into Postman:

1. Create a new environment with variable `baseUrl` = `http://localhost:5000/api`
2. Create a variable `token` (will be set automatically after login)
3. Use `{{baseUrl}}` and `{{token}}` in requests

## Error Codes

- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error
