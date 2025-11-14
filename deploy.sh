#!/bin/bash

# Deploy Script for Document QA Assistant

echo "🚀 Starting deployment preparation..."

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: Document QA Assistant"
fi

# Check if GitHub remote exists
if ! git remote | grep -q origin; then
    echo "⚠️  No GitHub remote found!"
    echo "Please create a GitHub repository and run:"
    echo "git remote add origin https://github.com/yourusername/your-repo.git"
    echo "git push -u origin main"
    exit 1
fi

echo "✅ Git repository ready"

# Update .gitignore
echo "📝 Updating .gitignore..."
cat > .gitignore << 'EOF'
# Python
__pycache__/
*.py[cod]
.venv/
*.egg-info/
backend/data/index/*.bin
backend/data/index/*.npy

# Node
node_modules/
dist/
*.log

# Environment
.env
.env.local
.env.production

# IDE & OS
.vscode/
.DS_Store

# Backups
frontend-old/
EOF

# Push to GitHub
echo "📤 Pushing to GitHub..."
git add .
git commit -m "Prepare for deployment" || echo "No changes to commit"
git push origin main

echo ""
echo "✅ Repository is ready for deployment!"
echo ""
echo "📋 Next Steps:"
echo ""
echo "1️⃣  Deploy Backend to Render:"
echo "   → Go to https://render.com"
echo "   → New Web Service → Connect your GitHub repo"
echo "   → Root Directory: backend"
echo "   → Build Command: pip install -r requirements.txt && python -m spacy download en_core_web_sm"
echo "   → Start Command: uvicorn main:app --host 0.0.0.0 --port \$PORT"
echo ""
echo "2️⃣  Deploy Frontend to Vercel:"
echo "   → Go to https://vercel.com"
echo "   → Import your GitHub repo"
echo "   → Root Directory: frontend"
echo "   → Framework: Vite"
echo "   → Environment Variable: VITE_API_URL=<your-render-backend-url>"
echo ""
echo "3️⃣  Or use Docker:"
echo "   → docker-compose up -d"
echo ""
echo "📖 See DEPLOYMENT_GUIDE.md for detailed instructions!"
