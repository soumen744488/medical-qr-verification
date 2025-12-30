# Environment Configuration Template

## Backend Environment Variables

Create `.env` file in backend directory or set in docker-compose.yml:

```properties
# Spring Boot Configuration
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/medical_qr_db
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=1001
SPRING_DATASOURCE_DRIVER_CLASS_NAME=org.postgresql.Driver

# JPA/Hibernate
SPRING_JPA_HIBERNATE_DDL_AUTO=update
SPRING_JPA_SHOW_SQL=false
SPRING_JPA_PROPERTIES_HIBERNATE_DIALECT=org.hibernate.dialect.PostgreSQLDialect
SPRING_JPA_PROPERTIES_HIBERNATE_FORMAT_SQL=true

# JWT Configuration
JWT_SECRET=your-secret-key-minimum-32-characters-long-for-production
JWT_EXPIRATION=86400000

# Server
SERVER_PORT=8080
SERVER_SERVLET_CONTEXT_PATH=/

# Logging
LOGGING_LEVEL_ROOT=INFO
LOGGING_LEVEL_COM_MEDICAL_QR=DEBUG

# CORS
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:80
```

## Frontend Environment Variables

Create `.env` file in frontend directory:

```bash
# API Configuration
REACT_APP_API_URL=http://localhost:8080

# Build Configuration (optional)
REACT_APP_ENV=development
SKIP_PREFLIGHT_CHECK=true
```

## PostgreSQL Configuration

Database connection details:
```
Host: localhost
Port: 5432
Database: medical_qr_db
Username: postgres
Password: 1001
```

### Create Database Manually

```sql
-- Connect as superuser
psql -U postgres

-- Create database
CREATE DATABASE medical_qr_db;

-- Create user (optional, if not using default postgres)
CREATE USER medical_user WITH ENCRYPTED PASSWORD 'secure_password_here';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE medical_qr_db TO medical_user;

-- Connect to database
\c medical_qr_db

-- Exit
\q
```

## Docker Compose Environment

Configured in `docker-compose.yml`:

```yaml
services:
  postgres:
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: 1001
      POSTGRES_DB: medical_qr_db
  
  backend:
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/medical_qr_db
      SPRING_DATASOURCE_USERNAME: postgres
      SPRING_DATASOURCE_PASSWORD: 1001
      JWT_SECRET: your-secret-key-change-this-in-production
      JWT_EXPIRATION: 86400000
  
  frontend:
    environment:
      REACT_APP_API_URL: http://backend:8080
```

## Kubernetes ConfigMap & Secrets

### ConfigMap (k8s/configmap.yaml)
```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: medical-qr-config
data:
  SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/medical_qr_db
  SPRING_DATASOURCE_USERNAME: postgres
  JWT_EXPIRATION: "86400000"
```

### Secret (k8s/configmap.yaml)
```yaml
apiVersion: v1
kind: Secret
metadata:
  name: medical-qr-secret
type: Opaque
stringData:
  SPRING_DATASOURCE_PASSWORD: "1001"
  JWT_SECRET: "your-secret-key-change-this-in-production-please"
```

## Development vs Production

### Development
```properties
# Backend
SPRING_JPA_HIBERNATE_DDL_AUTO=update
SPRING_JPA_SHOW_SQL=true
LOGGING_LEVEL_ROOT=DEBUG
JWT_SECRET=dev-secret-key-for-testing-only

# Frontend
REACT_APP_ENV=development
REACT_APP_API_URL=http://localhost:8080
```

### Production
```properties
# Backend
SPRING_JPA_HIBERNATE_DDL_AUTO=validate
SPRING_JPA_SHOW_SQL=false
LOGGING_LEVEL_ROOT=INFO
JWT_SECRET=production-grade-secret-key-minimum-64-characters-long-and-random
SPRING_DATASOURCE_HIKARI_MAXIMUM_POOL_SIZE=10
SPRING_DATASOURCE_HIKARI_MINIMUM_IDLE=5

# Frontend
REACT_APP_ENV=production
REACT_APP_API_URL=https://api.yourdomain.com
GENERATE_SOURCEMAP=false

# HTTPS/SSL
SERVER_SSL_ENABLED=true
SERVER_SSL_KEY_STORE=classpath:keystore.jks
SERVER_SSL_KEY_STORE_PASSWORD=your-keystore-password
```

## Security Configuration

### JWT Secret Generation (Linux/Mac)
```bash
# Generate 64-character random secret
openssl rand -base64 48

# Or using Python
python3 -c "import secrets; print(secrets.token_urlsafe(48))"

# Or using Node.js
node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"
```

### Database Password Security

```bash
# Generate strong password
openssl rand -base64 24

# Store securely in environment or secrets manager
export DB_PASSWORD=$(openssl rand -base64 24)
```

## Configuration Files

### Backend (application.properties)
Location: `backend/src/main/resources/application.properties`

### Frontend (.env)
Location: `frontend/.env`

### Docker Compose (.env)
Location: `.env` in project root (optional)

## Environment File (.env) Example

Create `.env` file in project root:

```bash
# PostgreSQL
POSTGRES_USER=postgres
POSTGRES_PASSWORD=1001
POSTGRES_DB=medical_qr_db

# Spring Boot
SPRING_DATASOURCE_URL=jdbc:postgresql://postgres:5432/medical_qr_db
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=1001

# JWT
JWT_SECRET=your-secret-key-minimum-32-characters-for-production
JWT_EXPIRATION=86400000

# Frontend
REACT_APP_API_URL=http://localhost:8080

# Server
SERVER_PORT=8080
FRONTEND_PORT=80
```

Load in docker-compose.yml:
```yaml
services:
  backend:
    env_file: .env
```

## Notes

1. **Never commit secrets** to version control
2. **Use .gitignore** for .env files
3. **Rotate secrets regularly** in production
4. **Use secrets management** tools (Vault, AWS Secrets Manager)
5. **Enable HTTPS** in production with valid certificates
6. **Update packages** regularly for security patches
7. **Monitor logs** for suspicious activities
8. **Set up backups** for database
9. **Use strong passwords** (minimum 12 characters)
10. **Test configurations** in staging before production

## Troubleshooting

### Database Connection Failed
- Check database is running
- Verify connection string format
- Confirm username/password
- Check firewall/network access

### JWT Token Issues
- Ensure JWT_SECRET is set (minimum 32 chars)
- Check token expiration is reasonable
- Verify token is included in Authorization header

### CORS Issues
- Check CORS_ALLOWED_ORIGINS includes frontend URL
- Verify browser sends credentials if needed
- Check OPTIONS requests are handled

## Quick Reference

| Variable | Required | Default | Notes |
|----------|----------|---------|-------|
| SPRING_DATASOURCE_URL | Yes | - | PostgreSQL connection |
| SPRING_DATASOURCE_USERNAME | Yes | postgres | DB user |
| SPRING_DATASOURCE_PASSWORD | Yes | 1001 | DB password |
| JWT_SECRET | Yes | - | Minimum 32 chars |
| JWT_EXPIRATION | No | 86400000 | 24 hours |
| REACT_APP_API_URL | Yes | http://localhost:8080 | Backend URL |
| SERVER_PORT | No | 8080 | Backend port |
| LOGGING_LEVEL_ROOT | No | INFO | Log level |

---

For detailed setup instructions, see [QUICKSTART.md](QUICKSTART.md) and component-specific READMEs.
