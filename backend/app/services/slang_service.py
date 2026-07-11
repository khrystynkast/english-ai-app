import requests
import json
from app.config import GEMINI_API_KEY


def analyze_slang(text: str, source_lang: str, target_lang: str):
    api_key = GEMINI_API_KEY

    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"gemini-2.5-flash:generateContent?key={api_key}"
    )

    prompt = f"""
You are a bilingual slang expert.

SUPPORTED LANGUAGES:
- English
- Polish

TASK:
Detect if the input is:
1) slang
2) normal word with slang alternatives
3) not slang at all

RULES:
- If source_lang = EN → explain in Polish
- If source_lang = PL → explain in English
- ALWAYS return JSON
- NEVER use markdown

JSON FORMAT:

{{
  "mode": "",
  "slang": "",
  "meaning": "",
  "explanation": "",
  "example": "",
  "formal_version": "",
  "slang_versions": [],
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


    if "candidates" not in data:
        return {"error": "api_error"}


    raw = data["candidates"][0]["content"]["parts"][0]["text"]
    raw = raw.replace("```json", "").replace("```", "").strip()

    print("========== RAW SLANG RESPONSE ==========")
    print(raw)


    try:
        parsed = json.loads(raw)


        if "slang_versions" in parsed:


            if all(isinstance(item, str) for item in parsed["slang_versions"]):
                parsed["slang_versions"] = [
                    {"slang": item, "note": ""} for item in parsed["slang_versions"]
                ]


            elif all(isinstance(item, dict) for item in parsed["slang_versions"]):
                parsed["slang_versions"] = [
                    item for item in parsed["slang_versions"]
                    if item.get("slang")
                ]

   
            else:
                parsed["slang_versions"] = []

        return parsed

    except Exception as e:
        print("JSON ERROR:", e)
        return {"error": "json_error"}
