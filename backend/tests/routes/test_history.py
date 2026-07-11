from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_history_empty():
    response = client.get("/history/?type=translator")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_history_update_not_found():
    response = client.put("/history/9999", json={"translated_text": "new"})
    assert response.json() == {"error": "Translation not found"}
