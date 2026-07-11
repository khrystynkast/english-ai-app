from app.models.translation import Translation

def save_translation(db, input_text, source_lang, target_lang, translated_text, type="translator", slang_data=None):

    item = Translation(
        input_text=input_text,
        source_lang=source_lang,
        target_lang=target_lang,
        translated_text=translated_text,
        type=type,
        slang_data=slang_data
    )

    db.add(item)
    db.commit()
    db.refresh(item)

    return item


def get_history(db, type="translator"):
    return (
        db.query(Translation)
        .filter(Translation.type == type)
        .order_by(Translation.id.desc())
        .all()
    )


def update_translation(db, translation_id, translated_text):
    item = (
        db.query(Translation)
        .filter(Translation.id == translation_id)
        .first()
    )

    if not item:
        return None

    item.translated_text = translated_text

    db.commit()
    db.refresh(item)

    return item
