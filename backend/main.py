from fastapi import FastAPI, UploadFile, File
from utils.document_loader import extract_text_from_pdf
from utils.nlp_preprocess import preprocess_text
from utils.embedding_manager import add_to_vector_store, query_vector_store

app = FastAPI(title="Intelligent Document QA System")

@app.get("/")
def home():
    return {"message": "Document QA backend is running."}

@app.post("/upload/")
async def upload_document(file: UploadFile = File(...)):
    contents = await file.read()
    text = extract_text_from_pdf(contents)
    chunks = preprocess_text(text)
    add_to_vector_store(chunks, file.filename)
    return {"status": "success", "message": f"{file.filename} processed and indexed."}

@app.get("/ask/")
async def ask_question(q: str):
    answer = query_vector_store(q)
    return {"query": q, "answer": answer}
