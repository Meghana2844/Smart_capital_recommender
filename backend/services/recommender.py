import pandas as pd
import numpy as np
from models.embedding_model import model
from services.scorer import semantic_similarity, normalize
from services.embedder import generate_embeddings
import os
from services.embedder import generate_embeddings, save_embeddings, load_embeddings




investor_df = pd.read_csv("data/openvc_final.csv")
grant_df = pd.read_csv("data/govt_cleaned_final.csv")
incubator_df = pd.read_csv("data/incubators_master_final.csv")

# Define embedding paths
INVESTOR_EMB_PATH = "models/investor_embeddings.pkl"
GRANT_EMB_PATH = "models/grant_embeddings.pkl"
INCUBATOR_EMB_PATH = "models/incubator_embeddings.pkl"

# Load or generate investor embeddings
investor_embeddings = load_embeddings(INVESTOR_EMB_PATH)
if investor_embeddings is None:
    print("Generating investor embeddings...")
    investor_embeddings = generate_embeddings(
        investor_df["combined_text"].fillna("").tolist()
    )
    save_embeddings(INVESTOR_EMB_PATH, investor_embeddings)

# Same for grants
grant_embeddings = load_embeddings(GRANT_EMB_PATH)
if grant_embeddings is None:
    print("Generating grant embeddings...")
    grant_embeddings = generate_embeddings(
        grant_df["combined_text"].fillna("").tolist()
    )
    save_embeddings(GRANT_EMB_PATH, grant_embeddings)

# Same for incubators
incubator_embeddings = load_embeddings(INCUBATOR_EMB_PATH)
if incubator_embeddings is None:
    print("Generating incubator embeddings...")
    incubator_embeddings = generate_embeddings(
        incubator_df["combined_text"].fillna("").tolist()
    )
    save_embeddings(INCUBATOR_EMB_PATH, incubator_embeddings)
# -----------------------------
# Structured scoring helpers
# -----------------------------

def jaccard_similarity(a, b):
    set_a = set(str(a).lower().split(","))
    set_b = set(str(b).lower().split(","))
    if len(set_a | set_b) == 0:
        return 0
    return len(set_a & set_b) / len(set_a | set_b)

def stage_score(startup_stage, investor_stage):
    return 1 if str(startup_stage).lower() in str(investor_stage).lower() else 0

def geo_score(startup_country, countries):
    return 1 if str(startup_country).lower() in str(countries).lower() else 0

def ticket_score(startup_need, min_ticket, max_ticket):
    try:
        min_ticket = float(min_ticket)
        max_ticket = float(max_ticket)
        startup_need = float(startup_need)
        return 1 if min_ticket <= startup_need <= max_ticket else 0
    except:
        return 0

# -----------------------------
# MAIN HYBRID RECOMMENDER
# -----------------------------

def recommend(user_data, top_k=10):

    user_embedding = model.encode(user_data["description"])
    all_results = []

    # =========================
    # INVESTORS (Full Hybrid)
    # =========================

    investor_semantic = semantic_similarity(user_embedding, investor_embeddings)

    for i, row in investor_df.iterrows():

        semantic = investor_semantic[i]

        industry = jaccard_similarity(
            user_data["industries"],
            row.get("Industries", "")
        )

        stage = stage_score(
            user_data["stage"],
            row.get("Stage of investment", "")
        )

        geo = geo_score(
            user_data["country"],
            row.get("Countries of investment", "")
        )

        ticket = ticket_score(
            user_data["funding_need"],
            row.get("First cheque minimum", 0),
            row.get("First cheque maximum", 0)
        )

        final_score = (
            0.5 * semantic +
            0.2 * industry +
            0.1 * stage +
            0.1 * geo +
            0.1 * ticket
        )

        all_results.append({
            "name": row["investor_name"],
            "type": "Investor",
            "Location": row.get("Global HQ", "N/A"),
            "confidence": float(final_score)
        })

    # =========================
    # GRANTS
    # =========================

    grant_semantic = semantic_similarity(user_embedding, grant_embeddings)

    for i, row in grant_df.iterrows():

        semantic = grant_semantic[i]

        industry = jaccard_similarity(
            user_data["industries"],
            row.get("sector_clean", "")
        )

        final_score = (
            0.7 * semantic +
            0.3 * industry
        )

        all_results.append({
            "name": row["grant name"],
            "type": "Grant",
            "Location": "India",
            "confidence": float(final_score)
        })

    # =========================
    # INCUBATORS
    # =========================

    incubator_semantic = semantic_similarity(user_embedding, incubator_embeddings)

    for i, row in incubator_df.iterrows():

        semantic = incubator_semantic[i]

        geo = geo_score(
            user_data["country"],
            row.get("Country", "")
        )

        final_score = (
            0.6 * semantic +
            0.1 * geo
        )

        all_results.append({
            "name": row["incubator_name"],
            "type": "Incubator",
            "Location": row.get("incubator_location", "N/A"),
            "confidence": float(final_score)
        })

    # =========================
    # Normalize scores globally
    # =========================

    scores = np.array([r["confidence"] for r in all_results])
    scores = normalize(scores)

    # Convert to percentage
    for i in range(len(all_results)):
        all_results[i]["confidence"] = float(
            round(float(scores[i]) * 100, 2)
        )

    # =========================
    # Separate by entity type
    # =========================

    investors = [r for r in all_results if r["type"] == "Investor"]
    grants = [r for r in all_results if r["type"] == "Grant"]
    incubators = [r for r in all_results if r["type"] == "Incubator"]

    # Sort individually
    investors = sorted(investors, key=lambda x: x["confidence"], reverse=True)
    grants = sorted(grants, key=lambda x: x["confidence"], reverse=True)
    incubators = sorted(incubators, key=lambda x: x["confidence"], reverse=True)

    # =========================
    # Balanced Selection
    # =========================

    TOP_INVESTORS = 5
    TOP_INCUBATORS = 3
    TOP_GRANTS = 2

    final_results = (
        investors[:TOP_INVESTORS] +
        incubators[:TOP_INCUBATORS] +
        grants[:TOP_GRANTS]
    )

    return final_results