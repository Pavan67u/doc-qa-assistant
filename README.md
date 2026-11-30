# 📚 Document QA Assistant

An intelligent AI-powered document question-answering system that allows users to upload PDF documents and ask questions about their content using advanced language models.

## ✨ Features

- 📄 **PDF Document Upload** - Drag and drop PDF files for processing
- 🤖 **AI-Powered Q&A** - Ask questions in natural language and get intelligent answers
- 🔍 **Vector Search** - Uses FAISS for semantic similarity search
- 💬 **Conversation History** - Keep track of previous questions and answers
- 🎨 **Modern UI** - Beautiful, responsive React frontend with Tailwind CSS
- ⚡ **Fast Processing** - Efficient document chunking and embedding

## 🛠️ Tech Stack

### Backend
- **FastAPI** - High-performance Python web framework
- **PyMuPDF** - PDF text extraction
- **SpaCy** - Natural language processing
- **FAISS** - Vector similarity search
- **Sentence Transformers** - Text embeddings
- **Gemma 2:9B** - AI model via Ollama (or OpenAI API)

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Axios** - HTTP client

## 🚀 Quick Start

### Prerequisites

- Python 3.9+
- Node.js 18+ (via nvm)
- Ollama (for local AI model)

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv ../.venv
source ../.venv/bin/activate  # On Windows: ..\.venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Download SpaCy model
python -m spacy download en_core_web_sm

# Start backend server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup

```bash
# Load nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Ollama Setup

```bash
# Install Ollama from https://ollama.ai

# Pull the AI model
ollama pull gemma2:9b

# Start Ollama service (usually runs automatically)
ollama serve
```

## 📦 Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed deployment instructions including:

- Render (Free hosting)
- Vercel + Railway
- Docker deployment
- Production configuration

## 🎯 Usage

1. **Start both backend and frontend servers**
2. **Open** http://localhost:8080 in your browser
3. **Upload** a PDF document using drag-and-drop
4. **Ask questions** about the document content
5. **Get AI-powered answers** instantly

## 📁 Project Structure

```
doc-qa-assistant/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── requirements.txt        # Python dependencies
│   ├── utils/
│   │   ├── document_loader.py  # PDF processing
│   │   ├── embedding_manager.py # Vector search & AI
│   │   └── nlp_preprocess.py   # Text chunking
│   └── data/index/             # FAISS index storage
├── frontend/
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/             # Page components
│   │   └── lib/               # Utilities
│   ├── package.json           # Node dependencies
│   └── vite.config.ts         # Vite configuration
└── DEPLOYMENT_GUIDE.md        # Deployment instructions
```

## 🔧 Configuration

### Backend Environment Variables

Set the following in `backend/.env` and restart the backend to use OpenAI for answers.

```dotenv
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4.1-mini
```

With an OpenAI key configured, the backend sends each question and the matching PDF excerpts to the OpenAI API. PDF indexing and retrieval still run locally. If the key is omitted, answers use Ollama. To run locally with Qwen 3.5, install it with `ollama pull qwen3.5:latest`, add the following to `backend/.env`, and restart the backend. This setting selects Ollama even when an OpenAI key is configured.

```dotenv
DOCQA_ANSWER_PROVIDER=ollama
OLLAMA_MODEL=qwen3.5:latest
```

### Frontend Environment Variables

```bash
# frontend/.env
VITE_API_URL=http://localhost:8000
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👤 Author

**Pavan**
- GitHub: [@Pavan67u](https://github.com/Pavan67u)

## 🙏 Acknowledgments

- FastAPI for the excellent web framework
- Ollama for local AI model serving
- shadcn/ui for beautiful UI components
- The open-source community

---

**Built with ❤️ using FastAPI, React, and AI**
