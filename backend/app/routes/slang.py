import json
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db import SessionLocal
from app.schemas import SlangRequest
from app.services.slang_service import analyze_slang
from app.services.history_service import save_translation

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
def slang(req: SlangRequest, db: Session = Depends(get_db)):

    print("\n========== SLANG REQUEST ==========")
    print("Input text:", req.text)
    print("Source:", req.source_lang, "Target:", req.target_lang)

    result = analyze_slang(req.text, req.source_lang, req.target_lang)

    print("\n========== SLANG RESULT ==========")
    print(json.dumps(result, indent=2, ensure_ascii=False))

    saved = save_translation(
        db,
        input_text=req.text,
        source_lang=req.source_lang,
        target_lang=req.target_lang,
        translated_text=result.get("slang") or "",
        type="slang",
        slang_data=json.dumps(result, ensure_ascii=False)
    )

    print("\n========== SAVED TO DB ==========")
    print("ID:", saved.id)
    print("Slang:", saved.translated_text)
    print("Full JSON saved:", saved.slang_data)
    print("=================================\n")

    return result
