from fastapi import APIRouter, Depends, Body
from sqlalchemy.orm import Session

from app.db import SessionLocal
from app.services.history_service import (
    get_history,
    update_translation
)

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/")
def history(type: str = "translator", db: Session = Depends(get_db)):
    return get_history(db, type)


@router.put("/{translation_id}")
def update_translation_route(
    translation_id: int,
    data: dict = Body(...),
    db: Session = Depends(get_db)
):
    updated = update_translation(
        db,
        translation_id,
        data["translated_text"]
    )

    if not updated:
        return {"error": "Translation not found"}

    return updated
