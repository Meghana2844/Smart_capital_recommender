import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

def semantic_similarity(user_embedding, dataset_embeddings):
    scores = cosine_similarity([user_embedding], dataset_embeddings)
    return scores[0]

def normalize(scores):
    min_s = np.min(scores)
    max_s = np.max(scores)
    return (scores - min_s) / (max_s - min_s + 1e-9)