from pydantic import BaseModel


class TranslateRequest(BaseModel):
    text: str
    source_lang: str   
    target_lang: str   


class TranslationResponse(BaseModel):
    translation: str



class SlangRequest(BaseModel):
    text: str
    source_lang: str   
    target_lang: str   


class SlangResponse(BaseModel):
    mode: str | None = None
    slang: str | None = None
    meaning: str | None = None
    explanation: str | None = None
    example: str | None = None
    formal_version: str | None = None
    slang_versions: list | None = None
    error: str | None = None
    note: str | None = None
