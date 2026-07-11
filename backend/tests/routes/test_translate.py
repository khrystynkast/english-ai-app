from fastapi.testclient import TestClient
from app.main import app

def fake_call_gemini(text, source, target):
    return {
        "translation": "Mock translation",
        "corrected_text": "",
        "detected_language": source,
        "language_match": True,
        "synonym_groups": []
    }

import app.routes.translate as translate_route
translate_route.call_gemini = fake_call_gemini

client = TestClient(app)

def test_translate_basic():
    payload = {
        "text": "Hello",
        "source_lang": "EN",
        "target_lang": "PL"
    }

    response = client.post("/translate/", json=payload)
    assert response.status_code == 200
    assert response.json()["translation"] == "Mock translation"
