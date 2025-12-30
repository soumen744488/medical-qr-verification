# Kubernetes Deployment Guide

## Prerequisites

- Kubernetes cluster (Minikube, EKS, AKS, GKE)
- kubectl installed and configured
- Docker images built and available

## Building Docker Images

```bash
# Build backend image
cd backend
docker build -t medical-qr-backend:latest .

# Build frontend image
cd ../frontend
docker build -t medical-qr-frontend:latest .
```

## For Minikube Users

Enable local images:

```bash
eval $(minikube docker-env)

# Then build images
docker build -t medical-qr-backend:latest backend/
docker build -t medical-qr-frontend:latest frontend/
```

## Deployment Steps

1. **Create ConfigMap and Secrets**:
```bash
kubectl apply -f k8s/configmap.yaml
```

2. **Create Persistent Volumes**:
```bash
kubectl apply -f k8s/pvc.yaml
```

3. **Deploy PostgreSQL**:
```bash
kubectl apply -f k8s/postgres.yaml
kubectl get pods -w  # Wait for postgres pod to be ready
```

4. **Deploy Backend**:
```bash
kubectl apply -f k8s/backend.yaml
kubectl get pods -w  # Wait for backend pods to be ready
```

5. **Deploy Frontend**:
```bash
kubectl apply -f k8s/frontend.yaml
kubectl get pods -w
```

## Verify Deployment

```bash
# Check all resources
kubectl get all

# Check pods
kubectl get pods -o wide

# Check services
kubectl get svc

# View logs
kubectl logs -f deployment/backend
kubectl logs -f deployment/frontend
kubectl logs -f statefulset/postgres
```

## Access the Application

### For Minikube:
```bash
minikube service frontend
```

### For Docker Desktop:
- Frontend: http://localhost:30080
- Backend: http://localhost:8080

### For Cloud Clusters:
- Get the external IP of the frontend service
- Frontend: http://<EXTERNAL-IP>:80
- Backend: http://backend:8080 (internal)

## Scaling

Scale deployments:

```bash
kubectl scale deployment backend --replicas=3
kubectl scale deployment frontend --replicas=3
```

## Monitoring

```bash
# Check resource usage
kubectl top pods
kubectl top nodes

# Get detailed pod info
kubectl describe pod <pod-name>

# Stream logs
kubectl logs -f deployment/backend --all-containers=true
```

## Cleanup

```bash
# Delete all resources
kubectl delete -f k8s/

# Delete specific resource
kubectl delete deployment backend
kubectl delete statefulset postgres
```

## Troubleshooting

```bash
# Check events
kubectl get events

# Describe resources for issues
kubectl describe deployment backend
kubectl describe statefulset postgres

# Access pod shell
kubectl exec -it <pod-name> -- sh

# Port forward for debugging
kubectl port-forward service/backend 8080:8080
kubectl port-forward service/postgres 5432:5432
```
