import os
import faiss
import numpy as np
from sentence_transformers import SentenceTransformer
from dotenv import load_dotenv
import requests

# Load environment variables
load_dotenv()

# Use lightweight embedding model
model = SentenceTransformer("all-MiniLM-L6-v2")

# Paths for FAISS index and stored text chunks
index_path = "data/index/faiss_index.bin"
chunk_store_path = "data/index/chunks.npy"

# Ensure directories exist
os.makedirs("data/index", exist_ok=True)


def add_to_vector_store(chunks, doc_name):
    """Embed new document chunks and add to FAISS index."""
    vectors = model.encode(chunks, convert_to_numpy=True, normalize_embeddings=True)

    if os.path.exists(index_path):
        # Load existing index and chunks
        index = faiss.read_index(index_path)
        stored_chunks = np.load(chunk_store_path, allow_pickle=True).tolist()
        stored_chunks.extend(chunks)
    else:
        # Create new FAISS index
        dim = vectors.shape[1]
        index = faiss.IndexFlatIP(dim)  # cosine similarity (faster + less memory)
        stored_chunks = chunks

    # Add new vectors
    index.add(vectors)
    faiss.write_index(index, index_path)
    np.save(chunk_store_path, np.array(stored_chunks, dtype=object))


def query_vector_store(query):
    """Search FAISS index, build context, and query Llama 3.2 1B via Ollama."""
    if not os.path.exists(index_path):
        return "No documents indexed yet."

    # Encode user query
    query_vector = model.encode([query], convert_to_numpy=True, normalize_embeddings=True)

    # Load FAISS index and chunks
    index = faiss.read_index(index_path)
    stored_chunks = np.load(chunk_store_path, allow_pickle=True).tolist()

    # Get top 3 most relevant chunks
    distances, indices = index.search(query_vector, k=3)
    top_chunks = [stored_chunks[i] for i in indices[0] if i < len(stored_chunks)]
    context = "\n\n".join(top_chunks)

    # Build the final LLM prompt
    prompt = f"""
You are an intelligent document QA assistant.
Use the context below to answer the question accurately and concisely.
If the context is insufficient, respond with: "Not enough information."

Context:
{context}

Question: {query}
"""

    try:
        response = requests.post(
            "http://127.0.0.1:11434/api/generate",
            json={
                "model": "gemma2:9b",  # Google's model - excellent for document Q&A
                "prompt": prompt,
                "stream": False
            },
            timeout=180
        )

        if response.status_code != 200:
            return f"Ollama error: {response.text}"

        return response.json().get("response", "").strip()

    except Exception as e:
        return f"Error connecting to Ollama: {str(e)}"
