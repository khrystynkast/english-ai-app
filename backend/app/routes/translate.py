import json
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.schemas import TranslateRequest
from app.db import SessionLocal
from app.services.gemini_service import call_gemini
from app.services.history_service import save_translation

router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
def translate(req: TranslateRequest, db: Session = Depends(get_db)):

    try:
        raw = call_gemini(req.text, req.source_lang, req.target_lang)

        if isinstance(raw, str):
            raw = raw.replace("```json", "").replace("```", "").strip()
            parsed = json.loads(raw)
        else:
            parsed = raw

    except Exception as e:
        print("GEMINI ERROR:", e)

        parsed = {
            "translation": "",
            "corrected_text": "",
            "detected_language": req.source_lang,
            "language_match": True,
            "synonym_groups": [],
            "error": "backend_error",
            "note": "Translation temporarily unavailable."
        }

    saved = save_translation(
        db,
        input_text=req.text,
        source_lang=req.source_lang,
        target_lang=req.target_lang,
        translated_text=parsed.get("translation", ""),
        type="translator"   
    )

    parsed["id"] = saved.id

    return parsed
