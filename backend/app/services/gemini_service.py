import requests
import json
from app.config import GEMINI_API_KEY


def call_gemini(text: str, source_lang: str, target_lang: str):
    api_key = GEMINI_API_KEY

    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"gemini-2.5-flash:generateContent?key={api_key}"
    )

    prompt = f"""
You are a translation engine.

SUPPORTED LANGUAGES:
- English (EN)
- Polish (PL)

RULES:
- If detected language is NOT English or Polish:
    - translation = ""
    - corrected_text = ""
    - synonym_groups = []
    - language_match = false
    - error = "unsupported_language"
    - note = "Only English and Polish are supported."
- If grammar is correct:
    - corrected_text must be ""
- If grammar is incorrect:
    - corrected_text must contain the corrected version
- Synonyms must be in the SAME LANGUAGE as the translation
- The FIRST synonym MUST be the translated word itself
- If translation is empty → synonym_groups = []

RETURN JSON ONLY:

{{
  "translation": "",
  "detected_language": "",
  "language_match": true,
  "corrected_text": "",
  "synonym_groups": [
    {{
      "words": ["", "", ""]
    }}
  ],
  "error": "",
  "note": ""
}}

TEXT:
{text}
"""

    body = {
        "contents": [
            {
                "parts": [{"text": prompt}]
            }
        ]
    }

    response = requests.post(url, json=body)
    data = response.json()

    print("========== GEMINI RESPONSE ==========")
    print(data)

    if "candidates" not in data:
        return {
            "translation": "",
            "detected_language": source_lang,
            "language_match": False,
            "corrected_text": "",
            "synonym_groups": [],
            "error": "api_error",
            "note": "The translation service is temporarily unavailable."
        }

    raw_text = data["candidates"][0]["content"]["parts"][0]["text"]
    raw_text = raw_text.replace("```json", "").replace("```", "").strip()

    print("========== RAW TEXT ==========")
    print(raw_text)

    try:
        parsed = json.loads(raw_text)

        detected = str(parsed.get("detected_language", "")).lower()
        allowed = ["english", "polish", "en", "pl"]

        if detected not in allowed:
            return {
                "translation": "",
                "detected_language": detected,
                "language_match": False,
                "corrected_text": "",
                "synonym_groups": [],
                "error": "unsupported_language",
                "note": "Only English and Polish are supported."
            }

        return parsed

    except Exception as e:
        print("JSON ERROR:", e)

        return {
            "translation": "",
            "detected_language": source_lang,
            "language_match": False,
            "corrected_text": "",
            "synonym_groups": [],
            "error": "json_error",
            "note": "The model returned invalid JSON."
        }
