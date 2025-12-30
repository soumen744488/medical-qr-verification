# Medical QR Verification System - Quick Start Guide

## 🎯 What You Have

A complete, production-ready Medical QR Code Verification System with:
- ✅ React Frontend (QR Scanner + Admin Dashboard)
- ✅ Spring Boot Backend (REST APIs + JWT Auth)
- ✅ PostgreSQL Database
- ✅ Docker & Docker Compose
- ✅ Kubernetes Deployment Files

## 🚀 Start Using It (3 Minutes)

### Step 1: Start Services with Docker Compose
```bash
cd medical-qr-verification
docker-compose up -d
```

### Step 2: Verify Everything is Running
```bash
docker-compose ps
```

### Step 3: Access the Application

| Component | URL | Purpose |
|-----------|-----|---------|
| Frontend | http://localhost | Web Application |
| Backend API | http://localhost:8080 | REST API |
| Database | localhost:5432 | PostgreSQL |

## 👨‍💼 For Pharma Companies

1. **Register** at http://localhost:80/register
2. **Login** with your company credentials
3. **Add Medicine** - Define your medicine details
4. **Create Batch** - Group medicines into batches
5. **Generate QR Codes** - Bulk generate and download QR codes
6. **Download & Print** - Print QR codes for your medicine packaging

## 👥 For Customers

1. Open http://localhost:80/verify (or scan QR code)
2. Click "Start Scanning"
3. Point camera at medicine QR code
4. **Results**:
   - ✅ **GENUINE** - Medicine is authentic
   - ⚠️ **ALREADY_SCANNED** - Medicine was scanned before
   - ❌ **FAKE** - Invalid or copied QR code

## 📊 Database Configuration

Your database credentials (from application):
```
Host: localhost
Port: 5432
Database: medical_qr_db
Username: postgres
Password: 1001
```

Connect with:
```bash
psql -U postgres -h localhost -d medical_qr_db
```

## 🔧 API Examples

### Register Company
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Pharma Inc",
    "email": "admin@mypharma.com",
    "license_no": "LIC2024001",
    "password": "SecurePass123"
  }'
```

### Login (Get JWT Token)
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@mypharma.com",
    "password": "SecurePass123"
  }'
```

### Add Medicine (With JWT Token)
```bash
TOKEN="your_jwt_token_here"

curl -X POST http://localhost:8080/api/medicines \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Aspirin",
    "composition": "500mg Acetylsalicylic Acid",
    "dosage": "1 tablet twice daily",
    "instructions": "Take with food"
  }'
```

### Generate QR Code (With JWT Token)
```bash
TOKEN="your_jwt_token_here"
BATCH_ID="1"

curl -X POST "http://localhost:8080/api/qrcode/$BATCH_ID" \
  -H "Authorization: Bearer $TOKEN"
```

### Verify QR Code (Public - No Token Needed)
```bash
QR_TOKEN="550e8400-e29b-41d4-a716-446655440000"

curl -X GET "http://localhost:8080/api/verify/$QR_TOKEN"
```

## 🐳 Docker Compose Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres

# Stop services
docker-compose down

# Remove volumes (WARNING: Deletes database)
docker-compose down -v

# Rebuild images
docker-compose build

# Access database shell
docker-compose exec postgres psql -U postgres -d medical_qr_db
```

## ☸️ Kubernetes Deployment

```bash
# Prerequisites: Minikube or K8s cluster

# For Minikube, use local images
eval $(minikube docker-env)
docker build -t medical-qr-backend:latest backend/
docker build -t medical-qr-frontend:latest frontend/

# Deploy
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/pvc.yaml
kubectl apply -f k8s/postgres.yaml
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml

# Check status
kubectl get pods -w

# Access (Minikube)
minikube service frontend

# View logs
kubectl logs -f deployment/backend
kubectl logs -f deployment/frontend
```

## 📁 Project Organization

```
medical-qr-verification/
├── frontend/          ← React JS app
├── backend/           ← Spring Boot API
├── k8s/               ← Kubernetes files
├── docker-compose.yml ← Local setup
└── README.md          ← Full documentation
```

## 🛠️ Development

### Backend Development
```bash
cd backend
mvn clean install
mvn spring-boot:run
# Runs on http://localhost:8080
```

### Frontend Development
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

## 🔐 Security Notes

⚠️ **For Production**:
1. Change JWT secret in `application.properties`
2. Update database password
3. Use HTTPS/SSL
4. Enable CORS properly
5. Set strong environment variables
6. Use external secrets management (Vault, AWS Secrets Manager)
7. Enable database encryption
8. Implement rate limiting
9. Add API logging/monitoring
10. Regular security audits

## 📞 Common Issues

### Database Connection Failed
```bash
# Check if postgres is running
docker-compose ps postgres

# Check logs
docker-compose logs postgres

# Verify credentials in application.properties
```

### Frontend Can't Connect to Backend
```bash
# Check backend is running
docker-compose ps backend

# Check CORS is enabled in SecurityConfig.java

# Verify API URL in frontend .env
REACT_APP_API_URL=http://backend:8080
```

### Port Already in Use
```bash
# Kill process on port 80
sudo lsof -ti:80 | xargs kill -9

# Or change port in docker-compose.yml
ports:
  - "8000:80"  # Change from 80 to 8000
```

## 📚 Full Documentation

- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)
- [Kubernetes Guide](k8s/README.md)
- [Main README](README.md)

## 🆘 Get Help

1. Check logs: `docker-compose logs service-name`
2. Read READMEs in each folder
3. Check application.properties for config
4. Review error messages carefully

## ✅ Checklist for Production

- [ ] Change all default passwords
- [ ] Update JWT secret (minimum 32 chars)
- [ ] Configure HTTPS/SSL certificates
- [ ] Set up proper database backups
- [ ] Enable request logging and monitoring
- [ ] Configure rate limiting
- [ ] Set up CI/CD pipeline
- [ ] Add comprehensive error handling
- [ ] Set up alerts and monitoring
- [ ] Test disaster recovery
- [ ] Perform security audit
- [ ] Load test the application
- [ ] Set up auto-scaling policies
- [ ] Configure database replication
- [ ] Enable API rate limiting

---

**Need to build from scratch?** Check [README.md](README.md) for detailed documentation.

**Ready to customize?** Each component has its own README with detailed configuration options.
