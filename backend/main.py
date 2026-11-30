from fastapi import FastAPI, UploadFile, File, Query
from fastapi.middleware.cors import CORSMiddleware
from utils.document_loader import extract_text_from_pdf
from utils.nlp_preprocess import preprocess_text
from utils.embedding_manager import add_to_vector_store, query_vector_store

app = FastAPI(title="Intelligent Document QA System")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Document QA backend is running."}

@app.post("/upload/")
async def upload_document(file: UploadFile = File(...)):
    try:
        # Validate file type
        if not file.filename or not file.filename.lower().endswith('.pdf'):
            return {"status": "error", "message": "Only PDF files are supported"}
        
        contents = await file.read()
        
        # Check if file is empty
        if len(contents) == 0:
            return {"status": "error", "message": "Empty file uploaded"}
        
        text = extract_text_from_pdf(contents)
        
        # Check if any text was extracted
        if not text or len(text.strip()) == 0:
            return {"status": "error", "message": "No text could be extracted from the PDF"}
        
        chunks = preprocess_text(text)
        
        # Check if chunks were created
        if not chunks or len(chunks) == 0:
            return {"status": "error", "message": "Could not process the document"}
        
        document_id = add_to_vector_store(chunks, file.filename)
        return {"status": "success", "document_id": document_id, "message": f"{file.filename} processed and indexed successfully. Extracted {len(chunks)} text chunks."}
    
    except Exception as e:
        return {"status": "error", "message": f"Error processing file: {str(e)}"}

@app.get("/ask/")
async def ask_question(q: str, document_id: list[str] = Query(default=None)):
    answer = query_vector_store(q, document_id)
    return {"query": q, "answer": answer}
