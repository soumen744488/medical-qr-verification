# Medical QR Code Verification System

A comprehensive system to verify the authenticity of medicines using secure QR codes, preventing counterfeit drugs from reaching consumers.

## 🎯 Project Overview

This system enables pharmaceutical companies to:
- Register medicines and create batches
- Generate secure QR codes for each batch
- Track QR code scans

Customers can:
- Scan QR codes using their device camera
- Verify medicine authenticity instantly
- Detect counterfeit or already-scanned medicines

## 🏗️ System Architecture

```
┌─────────────────┐         ┌──────────────────┐         ┌──────────────────┐
│                 │         │                  │         │                  │
│  React Frontend │────────▶│  Spring Boot API │────────▶│   PostgreSQL     │
│  (Port 80/3000)│◀────────│  (Port 8080)     │◀────────│   (Port 5432)    │
│                 │         │                  │         │                  │
└─────────────────┘         └──────────────────┘         └──────────────────┘
     JWT Token                 JWT Validation              Database
     QR Scanner              REST Endpoints             Schema & Data
```

## 📋 Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Frontend** | React JS | 18.x |
| **Backend** | Spring Boot | 3.2.0 |
| **Database** | PostgreSQL | 15+ |
| **Authentication** | JWT (JJWT) | 0.12.3 |
| **Container** | Docker | Latest |
| **Orchestration** | Kubernetes | 1.24+ |
| **QR Scanner** | html5-qrcode | 2.3.x |
| **QR Generator** | qrcode.react | 1.0.x |

## 📁 Project Structure

```
medical-qr-verification/
├── frontend/                    # React JS application
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── services/            # API services
│   │   ├── styles/              # CSS files
│   │   ├── App.js               # Main app
│   │   └── index.js             # Entry point
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
│
├── backend/                     # Spring Boot application
│   ├── src/main/java/
│   │   └── com/medical/qr/
│   │       ├── config/          # JWT & Security config
│   │       ├── controller/      # REST endpoints
│   │       ├── service/         # Business logic
│   │       ├── repository/      # Data access
│   │       ├── entity/          # JPA entities
│   │       ├── dto/             # Data transfer objects
│   │       └── MedicalQrApplication.java
│   ├── pom.xml
│   ├── Dockerfile
│   └── README.md
│
├── k8s/                         # Kubernetes manifests
│   ├── configmap.yaml           # Configuration
│   ├── pvc.yaml                 # Persistent volumes
│   ├── postgres.yaml            # Database StatefulSet
│   ├── backend.yaml             # Backend deployment
│   ├── frontend.yaml            # Frontend deployment
│   └── README.md
│
├── docker-compose.yml           # Docker compose setup
└── README.md                    # This file
```

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose
- Java 11+ (for local development)
- Maven 3.9+ (for local development)
- PostgreSQL 15+ (for local development)
- Node.js 16+ (for frontend development)

### Option 1: Docker Compose (Recommended)

```bash
# Clone the repository
cd medical-qr-verification

# Start all services
docker-compose up -d

# Verify services
docker-compose ps
```

Access the application:
- **Frontend**: http://localhost:80
- **Backend API**: http://localhost:8080
- **Database**: localhost:5432

### Option 2: Local Development

#### Database Setup
```bash
# Create PostgreSQL database
createdb -U postgres medical_qr_db

# Or using psql
psql -U postgres
# CREATE DATABASE medical_qr_db;
```

#### Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend runs on: http://localhost:8080

#### Frontend
```bash
cd frontend
npm install
npm start
```

Frontend runs on: http://localhost:3000

### Option 3: Kubernetes Deployment

```bash
# Prerequisites: Minikube or any K8s cluster

# Build and deploy
cd medical-qr-verification

# For Minikube
eval $(minikube docker-env)

# Build images
docker build -t medical-qr-backend:latest backend/
docker build -t medical-qr-frontend:latest frontend/

# Deploy to Kubernetes
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/pvc.yaml
kubectl apply -f k8s/postgres.yaml
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml

# For Minikube access
minikube service frontend
```

See [k8s/README.md](k8s/README.md) for detailed Kubernetes instructions.

## 📚 API Documentation

### Authentication Endpoints

**Register**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "PharmaCorp Ltd",
  "email": "company@pharma.com",
  "license_no": "LIC123456",
  "password": "securepass123"
}
```

**Login**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "company@pharma.com",
  "password": "securepass123"
}

Response:
{
  "token": "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9...",
  "message": "Login successful"
}
```

### Medicine Endpoints

**Add Medicine** (Requires JWT)
```bash
POST /api/medicines
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Aspirin",
  "composition": "500mg Acetylsalicylic Acid",
  "dosage": "1 tablet twice daily",
  "instructions": "Take with food. Not for children under 6 years."
}
```

**Get Medicines** (Requires JWT)
```bash
GET /api/medicines
Authorization: Bearer {token}
```

### Batch Endpoints

**Create Batch** (Requires JWT)
```bash
POST /api/batches
Authorization: Bearer {token}
Content-Type: application/json

{
  "medicineId": 1,
  "batchNo": "BATCH-2024-001",
  "manufactureDate": "2024-01-15",
  "expiryDate": "2025-01-15"
}
```

### QR Code Endpoints

**Generate QR Code** (Requires JWT)
```bash
POST /api/qrcode/{batchId}
Authorization: Bearer {token}

Response:
{
  "token": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Verify QR Code** (Public - No Auth Required)
```bash
GET /api/verify/{token}

Response (Genuine):
{
  "status": "GENUINE",
  "message": "Medicine is authentic and genuine",
  "medicine": {
    "id": 1,
    "name": "Aspirin",
    "composition": "500mg Acetylsalicylic Acid",
    "dosage": "1 tablet twice daily",
    "instructions": "..."
  }
}

Response (Already Scanned):
{
  "status": "ALREADY_SCANNED",
  "message": "This medicine has already been scanned",
  "firstScanTime": "2024-01-20T10:30:45"
}

Response (Fake):
{
  "status": "FAKE",
  "message": "Invalid QR code"
}
```

## 🔐 Security Features

- **JWT Authentication** - Stateless token-based authentication
- **Password Hashing** - BCrypt password encryption
- **CORS Protection** - Cross-origin request handling
- **HTTPS Ready** - Configure SSL/TLS in production
- **SQL Injection Prevention** - Prepared statements with JPA
- **Environment Variables** - Sensitive data in env vars, not committed

## 💾 Database Schema

### company
```sql
- id (PK)
- name
- email (UNIQUE)
- license_no (UNIQUE)
- password
- created_at
```

### medicine
```sql
- id (PK)
- company_id (FK)
- name
- composition
- dosage
- instructions
```

### batch
```sql
- id (PK)
- medicine_id (FK)
- batch_no (UNIQUE)
- manufacture_date
- expiry_date
```

### qr_code
```sql
- id (PK)
- batch_id (FK)
- token (UNIQUE)
- status (NEW/SCANNED)
- created_at
- first_scanned_at
```

### scan_log
```sql
- id (PK)
- qr_id (FK)
- scan_time
- device_id
```

## 🧪 Testing

### Manual Testing with cURL

```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "TestCorp",
    "email": "test@corp.com",
    "license_no": "TEST123",
    "password": "test123"
  }'

# Login
TOKEN=$(curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@corp.com",
    "password": "test123"
  }' | jq -r '.token')

# Add medicine
curl -X POST http://localhost:8080/api/medicines \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Paracetamol",
    "composition": "500mg",
    "dosage": "1 tablet",
    "instructions": "As needed"
  }'
```

## 📊 Features

### Pharma Company Admin Dashboard
- ✅ Register and login
- ✅ Add medicines
- ✅ Create medicine batches
- ✅ Generate QR codes in bulk
- ✅ Download QR codes as PNG

### Customer Verification Portal
- ✅ Scan QR codes with device camera
- ✅ View medicine details
- ✅ Check authenticity status
- ✅ Detect counterfeit medicines
- ✅ Detect already-scanned medicines

## 🔮 Future Enhancements

- [ ] Mobile application (React Native/Flutter)
- [ ] Blockchain-based verification
- [ ] Geo-location based counterfeit detection
- [ ] Government drug database integration
- [ ] Analytics dashboard for pharma companies
- [ ] SMS/Email notifications
- [ ] Barcode support
- [ ] Multi-language support
- [ ] Admin dashboard for government

## 📝 License

MIT License - See LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Support

For issues, questions, or suggestions:
- Create an issue in the repository
- Contact: support@medicalqr.com

## 🙏 Acknowledgments

- Spring Boot team for the excellent framework
- React community for UI libraries
- PostgreSQL for reliable database
- Kubernetes community for orchestration tools

---

**Version**: 1.0.0  
**Last Updated**: December 2024
# medical-qr-verification
