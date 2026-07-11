import json
from unittest.mock import patch, MagicMock
import app.services.gemini_service as gemini

def test_call_gemini_success():
    fake_response = {
        "candidates": [
            {
                "content": {
                    "parts": [
                        {"text": json.dumps({
                            "translation": "Hello",
                            "detected_language": "English",
                            "language_match": True,
                            "corrected_text": "",
                            "synonym_groups": []
                        })}
                    ]
                }
            }
        ]
    }

    mock_post = MagicMock()
    mock_post.json.return_value = fake_response

    with patch("requests.post", return_value=mock_post):
        result = gemini.call_gemini("Cześć", "PL", "EN")

    assert result["translation"] == "Hello"
