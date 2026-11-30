import spacy

nlp = spacy.load("en_core_web_sm")

def preprocess_text(text, chunk_size=500):
    doc = nlp(text)
    sentences = [sent.text.strip() for sent in doc.sents if sent.text.strip()]
    chunks, temp = [], ""
    for sentence in sentences:
        if len(temp) + len(sentence) < chunk_size:
            temp += " " + sentence
        else:
            if temp:
                chunks.append(temp.strip())
            temp = sentence
    if temp:
        chunks.append(temp.strip())
    return chunks
