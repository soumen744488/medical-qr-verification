# Medical QR Verification System - Deployment Checklist

## 🎯 Pre-Deployment Checklist

### Prerequisites
- [ ] Docker installed and running
- [ ] Docker Compose installed
- [ ] Node.js 16+ installed
- [ ] Java 11+ installed
- [ ] Maven 3.9+ installed
- [ ] PostgreSQL 15+ running (or will use containerized)
- [ ] Port 80 available for frontend
- [ ] Port 8080 available for backend
- [ ] Port 5432 available for database

### Environment Setup
- [ ] All configuration files reviewed
- [ ] Database credentials verified
- [ ] JWT secret configured
- [ ] Environment variables documented
- [ ] Database automatically creates schema on startup

---

## 🚀 Deployment Steps

### Phase 1: Docker Compose Deployment (Recommended)

#### Step 1: Prepare Environment
```bash
cd /home/soumenp/Documents/medical-qr-verification
ls -la
# Should show: docker-compose.yml, frontend/, backend/, k8s/
```

#### Step 2: Start Services
```bash
docker-compose up -d
```

#### Step 3: Verify Services Running
```bash
docker-compose ps
# All 3 services should show "Up"
```

#### Step 4: Wait for Database to Initialize
```bash
docker-compose logs postgres
# Wait for "database system is ready to accept connections"
sleep 30
```

#### Step 5: Check Backend Health
```bash
docker-compose logs backend | grep "Started MedicalQrApplication"
# Look for "Tomcat started on port(s): 8080"
```

#### Step 6: Access Application
```bash
# Open browser
http://localhost:80
```

---

### Phase 2: Kubernetes Deployment

#### Prerequisites for Kubernetes
- [ ] kubectl installed and configured
- [ ] Minikube running (or cloud cluster)
- [ ] Context set correctly: `kubectl config current-context`
- [ ] Docker images accessible to cluster

#### Step 1: Set Up Minikube (if local)
```bash
minikube start
eval $(minikube docker-env)
```

#### Step 2: Build Docker Images
```bash
cd /home/soumenp/Documents/medical-qr-verification

docker build -t medical-qr-backend:latest backend/
docker build -t medical-qr-frontend:latest frontend/

# Verify images
docker images | grep medical-qr
```

#### Step 3: Deploy Configuration
```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/pvc.yaml
```

#### Step 4: Deploy Database
```bash
kubectl apply -f k8s/postgres.yaml

# Wait for database pod
kubectl get pods -w
# Ctrl+C when postgres pod is "Running" with "1/1"
```

#### Step 5: Deploy Backend
```bash
kubectl apply -f k8s/backend.yaml

# Check deployment
kubectl get deployments
kubectl get pods -w
```

#### Step 6: Deploy Frontend
```bash
kubectl apply -f k8s/frontend.yaml

# Check all pods
kubectl get pods
```

#### Step 7: Access Application
```bash
# For Minikube
minikube service frontend

# For other clusters, get external IP
kubectl get svc frontend
```

---

### Phase 3: Local Development Setup

#### Backend
```bash
cd backend

# Build
mvn clean package

# Run
mvn spring-boot:run

# Or run JAR
java -jar target/qr-verification-1.0.0.jar
```

#### Frontend
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Production build
npm run build
```

---

## ✅ Post-Deployment Verification

### Test Application Access
```bash
# Check frontend
curl http://localhost:80

# Check backend API
curl http://localhost:8080/api/medicines -H "Authorization: Bearer fake-token"
# Should return 401 (unauthorized is expected for invalid token)

# Check database
docker-compose exec postgres psql -U postgres -d medical_qr_db -c "SELECT VERSION();"
```

### Verify API Functionality

#### 1. Register Company
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Pharma",
    "email": "test@pharma.com",
    "license_no": "TEST123",
    "password": "test123"
  }'

# Should return token
```

#### 2. Login
```bash
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@pharma.com",
    "password": "test123"
  }' | grep -o '"token":"[^"]*' | cut -d'"' -f4)

echo "Token: $TOKEN"
```

#### 3. Add Medicine
```bash
curl -X POST http://localhost:8080/api/medicines \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Aspirin",
    "composition": "500mg",
    "dosage": "1 tablet",
    "instructions": "Take with food"
  }'

# Should return medicine object
```

#### 4. Create Batch
```bash
curl -X POST http://localhost:8080/api/batches \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "medicineId": 1,
    "batchNo": "BATCH001",
    "manufactureDate": "2024-01-01",
    "expiryDate": "2025-01-01"
  }'

# Should return batch object
```

#### 5. Generate QR Code
```bash
RESPONSE=$(curl -s -X POST http://localhost:8080/api/qrcode/1 \
  -H "Authorization: Bearer $TOKEN")

QR_TOKEN=$(echo $RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)

echo "QR Token: $QR_TOKEN"
```

#### 6. Verify QR Code
```bash
curl -X GET "http://localhost:8080/api/verify/$QR_TOKEN"

# Should return GENUINE status
```

---

## 🔍 Troubleshooting

### Service Won't Start

#### Backend Won't Connect to Database
```bash
# Check database logs
docker-compose logs postgres

# Check connection
docker-compose exec backend bash
# Inside container: nc -zv postgres 5432

# Verify credentials in application.properties
cat backend/src/main/resources/application.properties
```

#### Frontend Can't Connect to Backend
```bash
# Check backend is running
docker-compose logs backend

# Check CORS is enabled
# Verify in SecurityConfig.java

# Check API URL in frontend/.env
cat frontend/.env
```

#### Port Already in Use
```bash
# Check what's using the port
sudo lsof -i :80      # Frontend
sudo lsof -i :8080    # Backend
sudo lsof -i :5432    # Database

# Kill process (Linux/Mac)
sudo kill -9 <PID>

# Or change port in docker-compose.yml
```

### Database Issues

#### Can't Connect to PostgreSQL
```bash
# Check if service is running
docker-compose ps postgres

# Check logs
docker-compose logs postgres

# Verify connection string
# Should be: jdbc:postgresql://postgres:5432/medical_qr_db
```

#### Tables Not Created
```bash
# Check Spring Boot logs for DDL
docker-compose logs backend | grep -i "create\|table\|alter"

# Connect and verify
docker-compose exec postgres psql -U postgres -d medical_qr_db

# Inside psql:
\dt  # List all tables
\q  # Quit
```

### API Issues

#### 401 Unauthorized
- Ensure JWT token is included in Authorization header
- Format: `Authorization: Bearer <token>`
- Check token hasn't expired
- Verify JWT_SECRET matches

#### 404 Not Found
- Check endpoint path is correct
- Verify controller is deployed
- Check Spring logs for routing issues

#### 500 Internal Server Error
```bash
# Check backend logs
docker-compose logs backend

# Look for exception stack trace
# Common issues:
# - Database not connected
# - JWT secret not configured
# - Entity mapping issues
```

---

## 🔐 Security Checklist for Production

### Before Going Live
- [ ] Change JWT_SECRET to strong 64+ character string
- [ ] Update database password from default "1001"
- [ ] Enable HTTPS/SSL certificates
- [ ] Configure CORS to specific origin only
- [ ] Set up database backups
- [ ] Enable database encryption
- [ ] Configure firewall rules
- [ ] Set up monitoring and logging
- [ ] Implement rate limiting
- [ ] Set up authentication for APIs
- [ ] Review security headers
- [ ] Test with security scanner
- [ ] Set up incident response plan

### Environment Variables for Production
```properties
# Change these
SPRING_DATASOURCE_PASSWORD=very-strong-password-here-64-chars
JWT_SECRET=production-grade-secret-minimum-64-characters-long-random

# Configure these
SPRING_DATASOURCE_URL=jdbc:postgresql://prod-db-host:5432/medical_qr_db
SPRING_JPA_HIBERNATE_DDL_AUTO=validate  # Not update
LOGGING_LEVEL_ROOT=WARN
REACT_APP_API_URL=https://api.yourdomain.com
```

---

## 📊 Health Checks

### Frontend Health
```bash
curl -I http://localhost:80
# Should return 200 OK
```

### Backend Health
```bash
curl http://localhost:8080/actuator/health
# Or just ping an endpoint
curl http://localhost:8080/api/medicines -H "Authorization: Bearer test"
# Will fail auth but proves backend is running
```

### Database Health
```bash
docker-compose exec postgres pg_isready -U postgres
# Should return "accepting connections"
```

### Full System Health Script
```bash
#!/bin/bash
echo "=== System Health Check ==="
echo "Frontend: $(curl -s -o /dev/null -w '%{http_code}' http://localhost:80)"
echo "Backend: $(curl -s -o /dev/null -w '%{http_code}' http://localhost:8080/api/medicines -H 'Authorization: Bearer test')"
echo "Database: $(docker-compose exec -T postgres pg_isready -U postgres)"
```

---

## 📈 Monitoring

### View Real-time Logs
```bash
docker-compose logs -f backend    # Backend
docker-compose logs -f frontend   # Frontend
docker-compose logs -f postgres   # Database
```

### Check Resource Usage
```bash
docker stats
docker-compose exec postgres psql -U postgres -c "SELECT datname, pg_size_pretty(pg_database_size(datname)) FROM pg_database;"
```

### Monitor Kubernetes
```bash
kubectl top pods           # CPU and memory
kubectl get events         # Recent events
kubectl logs -f deployment/backend --all-containers=true
```

---

## 🧹 Cleanup

### Stop Services
```bash
docker-compose down
```

### Remove All Data
```bash
docker-compose down -v
# WARNING: This deletes all database data
```

### Remove Images
```bash
docker-compose down --rmi all
```

### Clean Up Kubernetes
```bash
kubectl delete -f k8s/
```

---

## 📋 Deployment Summary

### What Was Deployed

✅ **Frontend** - React application on port 80
✅ **Backend** - Spring Boot API on port 8080
✅ **Database** - PostgreSQL on port 5432
✅ **Configuration** - ConfigMaps and Secrets
✅ **Storage** - Persistent volumes for data
✅ **Networking** - Services and routing configured

### Access Points

| Component | URL | Username | Password |
|-----------|-----|----------|----------|
| Frontend | http://localhost:80 | - | - |
| Backend | http://localhost:8080 | - | - |
| Database | localhost:5432 | postgres | 1001 |

### Next Steps

1. **Register** a company at frontend
2. **Add medicines** and batches
3. **Generate QR codes**
4. **Test verification** with QR scanner
5. **Review logs** and monitor
6. **Plan production deployment** using Kubernetes

---

## 📞 Support

| Issue | Resource |
|-------|----------|
| Setup help | [QUICKSTART.md](QUICKSTART.md) |
| Configuration | [CONFIGURATION.md](CONFIGURATION.md) |
| API docs | [README.md](README.md#-api-documentation) |
| Frontend | [frontend/README.md](frontend/README.md) |
| Backend | [backend/README.md](backend/README.md) |
| Kubernetes | [k8s/README.md](k8s/README.md) |

---

## ✅ Final Checklist

- [ ] All services running and healthy
- [ ] Frontend accessible at http://localhost:80
- [ ] Backend API responding
- [ ] Database connected and populated
- [ ] Can register new company
- [ ] Can login successfully
- [ ] Can add medicines
- [ ] Can create batches
- [ ] Can generate QR codes
- [ ] Can verify QR codes
- [ ] Logs monitored
- [ ] Backups configured
- [ ] Security reviewed

---

**Deployment Date**: ________________

**Deployed By**: ________________

**Version**: 1.0.0

**Status**: ✅ READY FOR PRODUCTION

---

For detailed deployment instructions, see the specific README files in each component directory.

Good luck with your deployment! 🚀
