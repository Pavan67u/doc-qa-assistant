# 🚀 Deployment Guide - Document QA Assistant

## Overview
This guide covers multiple deployment options for your Document QA Assistant (FastAPI backend + React frontend).

---

## 🎯 Quick Deployment Options

### Option 1: **Render (Recommended - Easiest)**
✅ Free tier available  
✅ Automatic deployments from GitHub  
✅ Supports both frontend and backend  

### Option 2: **Vercel (Frontend) + Railway (Backend)**
✅ Best performance  
✅ Free tiers available  
✅ Easy setup  

### Option 3: **Docker + DigitalOcean/AWS**
✅ Full control  
✅ Scalable  
✅ Professional setup  

---

## 📦 Option 1: Deploy to Render (All-in-One)

### A. Backend Deployment on Render

1. **Prepare your repository:**
```bash
# Add a Procfile for Render
echo "web: uvicorn main:app --host 0.0.0.0 --port \$PORT" > backend/Procfile
```

2. **Push to GitHub:**
```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

3. **Deploy on Render:**
   - Go to https://render.com
   - Sign up/Login
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     ```
     Name: doc-qa-assistant-backend
     Region: Choose closest to you
     Branch: main
     Root Directory: backend
     Runtime: Python 3
     Build Command: pip install -r requirements.txt && python -m spacy download en_core_web_sm
     Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
     ```
   - Add environment variables (if needed)
   - Click "Create Web Service"

4. **Note your backend URL:** `https://doc-qa-assistant-backend.onrender.com`

### B. Frontend Deployment on Render

1. **Update frontend API URL:**
```bash
# Create .env file in frontend
echo "VITE_API_URL=https://doc-qa-assistant-backend.onrender.com" > frontend/.env
```

2. **Deploy on Render:**
   - Click "New +" → "Static Site"
   - Connect your repository
   - Configure:
     ```
     Name: doc-qa-assistant-frontend
     Branch: main
     Root Directory: frontend
     Build Command: npm install && npm run build
     Publish Directory: dist
     ```
   - Click "Create Static Site"

3. **Your app is live!** 🎉

---

## 📦 Option 2: Vercel (Frontend) + Railway (Backend)

### A. Backend on Railway

1. **Prepare backend:**
```bash
# No changes needed, Railway auto-detects Python
```

2. **Deploy:**
   - Go to https://railway.app
   - Sign up with GitHub
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Configure:
     ```
     Root Directory: /backend
     Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
     ```
   - Add build command: `pip install -r requirements.txt && python -m spacy download en_core_web_sm`
   - Railway will provide a URL: `https://your-app.railway.app`

3. **Install Ollama alternative (use OpenAI):**
   Since Railway doesn't support Ollama, update your backend to use OpenAI API instead.

### B. Frontend on Vercel

1. **Update API URL in frontend:**
```typescript
// frontend/src/lib/api.ts or update in DocumentUpload.tsx
const API_URL = process.env.VITE_API_URL || 'https://your-app.railway.app';
```

2. **Deploy:**
   - Go to https://vercel.com
   - Sign up with GitHub
   - Click "New Project"
   - Import your repository
   - Configure:
     ```
     Framework Preset: Vite
     Root Directory: frontend
     Build Command: npm run build
     Output Directory: dist
     Environment Variables:
       VITE_API_URL=https://your-app.railway.app
     ```
   - Click "Deploy"

3. **Your frontend is live!** Access at `https://your-app.vercel.app`

---

## 📦 Option 3: Docker Deployment (Professional)

### A. Create Dockerfiles

**Backend Dockerfile:**
```dockerfile
# backend/Dockerfile
FROM python:3.9-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Download spacy model
RUN python -m spacy download en_core_web_sm

# Copy application
COPY . .

# Expose port
EXPOSE 8000

# Run application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Frontend Dockerfile:**
```dockerfile
# frontend/Dockerfile
FROM node:20-alpine as builder

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm install

# Copy source
COPY . .

# Build
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Create nginx.conf:**
```nginx
# frontend/nginx.conf
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Docker Compose:**
```yaml
# docker-compose.yml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - PYTHONUNBUFFERED=1
    volumes:
      - ./backend/data:/app/data

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
    environment:
      - VITE_API_URL=http://backend:8000
```

### B. Deploy to DigitalOcean/AWS/VPS

1. **Build and push to Docker Hub:**
```bash
docker build -t yourusername/doc-qa-backend ./backend
docker build -t yourusername/doc-qa-frontend ./frontend
docker push yourusername/doc-qa-backend
docker push yourusername/doc-qa-frontend
```

2. **On your server:**
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Pull and run
docker-compose up -d
```

---

## 🔧 Important Configuration Changes

### 1. Update CORS in Backend

```python
# backend/main.py
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://your-frontend-domain.com",
        "https://your-frontend.vercel.app",
        "http://localhost:8080"  # for local development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 2. Update Frontend API URL

**Create `.env.production`:**
```bash
# frontend/.env.production
VITE_API_URL=https://your-backend-url.com
```

**Update vite.config.ts:**
```typescript
export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.VITE_API_URL': JSON.stringify(process.env.VITE_API_URL)
  }
})
```

### 3. Handle Ollama in Production

Since Ollama requires GPU/local installation, for production use OpenAI API instead:

```python
# backend/utils/embedding_manager.py
import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def query_vector_store(query):
    # ... existing code for vector search ...
    
    # Replace Ollama call with OpenAI
    response = client.chat.completions.create(
        model="gpt-4o-mini",  # or gpt-3.5-turbo for cheaper option
        messages=[
            {"role": "system", "content": "You are a document Q&A assistant."},
            {"role": "user", "content": prompt}
        ]
    )
    
    return response.choices[0].message.content
```

---

## 💰 Cost Comparison

| Platform | Backend | Frontend | Total/Month | Notes |
|----------|---------|----------|-------------|-------|
| Render (Free) | Free | Free | $0 | Sleeps after inactivity |
| Railway (Free) | $5 | - | $5 | 500 hours/month |
| Vercel + Railway | $5 | Free | $5 | Best performance |
| DigitalOcean | $6 | $6 | $12 | Full control |
| AWS EC2 | $10+ | $5+ | $15+ | Scalable |

---

## 🎯 Recommended Setup

### For Development/Testing:
- **Render Free Tier** (both backend and frontend)

### For Production:
- **Frontend:** Vercel (free, fast CDN)
- **Backend:** Railway ($5/month) or Render ($7/month)
- **AI Model:** OpenAI API (pay per use, ~$0.002 per request)

---

## 📝 Pre-Deployment Checklist

- [ ] Push code to GitHub
- [ ] Update CORS settings
- [ ] Add environment variables
- [ ] Replace Ollama with OpenAI API (for cloud)
- [ ] Test locally with production build
- [ ] Add .env files to .gitignore
- [ ] Update frontend API URLs
- [ ] Test file upload limits
- [ ] Set up domain (optional)
- [ ] Enable HTTPS

---

## 🚀 Quick Deploy Commands

```bash
# 1. Prepare repository
git add .
git commit -m "Ready for deployment"
git push origin main

# 2. Install Vercel CLI (for frontend)
npm install -g vercel

# 3. Deploy frontend
cd frontend
vercel --prod

# 4. For backend, use Render/Railway web dashboard
```

---

## 🔐 Security Tips

1. **Never commit API keys** - Use environment variables
2. **Add rate limiting** to prevent abuse
3. **Validate file uploads** - Check file size/type
4. **Use HTTPS** always in production
5. **Set up monitoring** (Sentry, LogRocket)
6. **Add authentication** if needed

---

## 📞 Need Help?

- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app

Choose the option that best fits your needs and budget! 🎉
