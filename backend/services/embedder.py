import pickle
import os
from models.embedding_model import model

def generate_embeddings(text_list):
    return model.encode(text_list, show_progress_bar=True)

def save_embeddings(path, embeddings):
    with open(path, "wb") as f:
        pickle.dump(embeddings, f)

def load_embeddings(path):
    if os.path.exists(path):
        with open(path, "rb") as f:
            return pickle.load(f)
    return None