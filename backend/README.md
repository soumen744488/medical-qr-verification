# Medical QR Code Verification System - Backend

Spring Boot REST API backend for the Medical QR Code Verification System.

## Features

- **JWT Authentication** - Secure token-based authentication
- **Company Management** - Register and manage pharmaceutical companies
- **Medicine Catalog** - Manage medicines with composition and dosage details
- **Batch Management** - Create and track medicine batches
- **QR Code Generation** - Generate unique QR codes with UUID tokens
- **Verification API** - Verify medicine authenticity and track scans
- **PostgreSQL Database** - Persistent data storage

## Technology Stack

- **Spring Boot 3.2.0** - Framework
- **Spring Security** - Authentication
- **JWT (JJWT)** - Token generation and validation
- **Spring Data JPA** - ORM
- **PostgreSQL 14+** - Database
- **Lombok** - Boilerplate reduction

## Prerequisites

- Java 11+
- Maven 3.9+
- PostgreSQL 14+

## Database Setup

Create PostgreSQL database:

```sql
CREATE DATABASE medical_qr_db;
```

## Configuration

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/medical_qr_db
spring.datasource.username=postgres
spring.datasource.password=your_password
jwt.secret=your-secret-key-minimum-32-characters-long
jwt.expiration=86400000
```

## Building & Running

```bash
# Build
mvn clean package

# Run
java -jar target/qr-verification-1.0.0.jar

# Or run with Maven
mvn spring-boot:run
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register pharmaceutical company
- `POST /api/auth/login` - Login and get JWT token

### Medicines
- `POST /api/medicines` - Add new medicine (requires auth)
- `GET /api/medicines` - Get all medicines for company (requires auth)

### Batches
- `POST /api/batches` - Create medicine batch (requires auth)
- `GET /api/batches/{id}` - Get batch details (requires auth)

### QR Code & Verification
- `POST /api/qrcode/{batchId}` - Generate QR code for batch (requires auth)
- `GET /api/verify/{token}` - Verify QR code (public)

## Docker

Build and run using Docker:

```bash
docker build -t medical-qr-backend .
docker run -p 8080:8080 \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://postgres:5432/medical_qr_db \
  -e SPRING_DATASOURCE_USERNAME=postgres \
  -e SPRING_DATASOURCE_PASSWORD=1001 \
  medical-qr-backend
```

## Project Structure

```
src/
├── java/com/medical/qr/
│   ├── MedicalQrApplication.java    (Main class)
│   ├── config/
│   │   ├── JwtTokenProvider.java    (JWT token generation)
│   │   ├── JwtAuthenticationFilter.java
│   │   └── SecurityConfig.java
│   ├── controller/                  (REST endpoints)
│   │   ├── AuthController.java
│   │   ├── MedicineController.java
│   │   ├── BatchController.java
│   │   └── VerificationController.java
│   ├── service/                     (Business logic)
│   │   ├── AuthService.java
│   │   ├── MedicineService.java
│   │   ├── BatchService.java
│   │   └── QRCodeService.java
│   ├── repository/                  (Data access)
│   │   ├── CompanyRepository.java
│   │   ├── MedicineRepository.java
│   │   ├── BatchRepository.java
│   │   ├── QRCodeRepository.java
│   │   └── ScanLogRepository.java
│   ├── entity/                      (JPA entities)
│   │   ├── Company.java
│   │   ├── Medicine.java
│   │   ├── Batch.java
│   │   ├── QRCode.java
│   │   ├── ScanLog.java
│   │   └── QRCodeStatus.java
│   └── dto/                         (Data transfer objects)
└── resources/
    └── application.properties
```

## Database Schema

### company
- id (PRIMARY KEY)
- name
- email (UNIQUE)
- license_no (UNIQUE)
- password
- created_at

### medicine
- id (PRIMARY KEY)
- company_id (FOREIGN KEY)
- name
- composition
- dosage
- instructions

### batch
- id (PRIMARY KEY)
- medicine_id (FOREIGN KEY)
- batch_no (UNIQUE)
- manufacture_date
- expiry_date

### qr_code
- id (PRIMARY KEY)
- batch_id (FOREIGN KEY)
- token (UNIQUE)
- status (NEW/SCANNED)
- created_at
- first_scanned_at

### scan_log
- id (PRIMARY KEY)
- qr_id (FOREIGN KEY)
- scan_time
- device_id
