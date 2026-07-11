from fastapi.testclient import TestClient
from app.main import app

def fake_analyze_slang(text, source, target):
    return {
        "slang": "mock slang",
        "meaning": "mock meaning",
        "explanation": "mock explanation"
    }

import app.routes.slang as slang_route
slang_route.analyze_slang = fake_analyze_slang

client = TestClient(app)

def test_slang_basic():
    payload = {
        "text": "sup bro",
        "source_lang": "EN",
        "target_lang": "PL"
    }

    response = client.post("/slang/", json=payload)
    assert response.status_code == 200
    assert response.json()["slang"] == "mock slang"
