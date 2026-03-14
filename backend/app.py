from fastapi import FastAPI
from pydantic import BaseModel
from services.recommender import recommend

from database import engine, Base

from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
import models.User

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


Base.metadata.create_all(bind=engine)


class StartupInput(BaseModel):
    description: str
    industries: Optional[str] = ""
    stage: Optional[str] = ""
    country: Optional[str] = ""
    funding_need: Optional[float] = 0


@app.post("/recommend")
def get_recommendations(data: StartupInput):
    return {
        "recommendations": recommend(data.dict())
    }