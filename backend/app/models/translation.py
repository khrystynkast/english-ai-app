from sqlalchemy import Column, Integer, String, Text
from app.db import Base

class Translation(Base):
    __tablename__ = "translations"

    id = Column(Integer, primary_key=True, index=True)
    input_text = Column(Text)
    source_lang = Column(String)
    target_lang = Column(String)
    translated_text = Column(Text)
    type = Column(String, default="translator")

    slang_data = Column(Text, nullable=True)
