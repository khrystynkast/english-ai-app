import json
from unittest.mock import patch, MagicMock
import app.services.slang_service as slang

def test_analyze_slang_success():
    fake_json = {
        "slang": "yo",
        "meaning": "hello",
        "explanation": "test",
        "slang_versions": ["yo", "hey"]
    }

    fake_response = {
        "candidates": [
            {
                "content": {
                    "parts": [{"text": json.dumps(fake_json)}]
                }
            }
        ]
    }

    mock_post = MagicMock()
    mock_post.json.return_value = fake_response

    with patch("requests.post", return_value=mock_post):
        result = slang.analyze_slang("yo", "EN", "PL")

    assert result["slang"] == "yo"
