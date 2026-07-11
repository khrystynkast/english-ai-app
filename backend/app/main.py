from fastapi import FastAPI
from app.db import Base, engine
from app.routes import translate, history, slang
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(translate.router, prefix="/translate")
app.include_router(history.router, prefix="/history")
app.include_router(slang.router, prefix="/slang")

@app.get("/")
def root():
    return {"status": "running"}