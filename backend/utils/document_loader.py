import fitz  # PyMuPDF

def extract_text_from_pdf(file_bytes: bytes) -> str:
    """
    Extracts text from a PDF file given as bytes.
    """
    with fitz.open(stream=file_bytes, filetype="pdf") as pdf:
        return "\n\n".join(page.get_text("text") for page in pdf)
