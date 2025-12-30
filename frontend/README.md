# Medical QR Code Verification System - Frontend

This is the React-based frontend for the Medical QR Code Verification System.

## Features

- **Pharma Company Authentication** - Secure JWT-based login and registration
- **Medicine Management** - Add and manage medicines with detailed information
- **Batch Creation** - Create medicine batches with manufacture and expiry dates
- **QR Code Generation** - Generate secure QR codes for medicine batches
- **QR Code Scanner** - Scan QR codes using device camera to verify medicine authenticity
- **Verification Results** - Display verification status (Genuine/Already Scanned/Fake)

## Technology Stack

- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls
- **html5-qrcode** - QR code scanning
- **qrcode.react** - QR code generation
- **JWT Decode** - JWT token parsing

## Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update REACT_APP_API_URL in .env if using different backend
```

## Running

```bash
# Development
npm start

# Production build
npm run build

# Run tests
npm test
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Login.js
│   ├── Register.js
│   ├── AdminDashboard.js
│   ├── MedicineForm.js
│   ├── BatchForm.js
│   ├── QRGenerator.js
│   └── QRScanner.js
├── pages/              # Page components
├── services/           # API and auth services
│   ├── api.js
│   ├── auth.js
│   └── medicine.js
├── styles/             # CSS files
├── App.js              # Main app component
└── index.js            # Entry point
```

## Docker

Build and run using Docker:

```bash
docker build -t medical-qr-frontend .
docker run -p 3000:80 medical-qr-frontend
```

## Environment Variables

- `REACT_APP_API_URL` - Backend API base URL (default: http://localhost:8080)

## API Endpoints Used

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Company registration
- `POST /api/medicines` - Add medicine
- `GET /api/medicines` - Get all medicines
- `POST /api/batches` - Create batch
- `POST /api/qrcode/{batchId}` - Generate QR code
- `GET /api/verify/{token}` - Verify medicine authenticity
