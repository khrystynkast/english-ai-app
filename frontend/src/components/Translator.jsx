import { useState } from "react";
import { translateText } from "../api/translateApi";

import copyIcon from "../assets/copy.png";
import swapIcon from "../assets/swap.png";

import "../styles/Translator.css";

export default function Translator() {

  const [text, setText] = useState("");
  const [translation, setTranslation] = useState(null);

  const [selectedWord, setSelectedWord] = useState(null);

  const [sourceLang, setSourceLang] = useState("EN");
  const [targetLang, setTargetLang] = useState("PL");

  const [correctedText, setCorrectedText] = useState("");
  const [languageMatch, setLanguageMatch] = useState(true);

  const [translationId, setTranslationId] = useState(null);


  function swapLanguages() {

    setSourceLang(targetLang);
    setTargetLang(sourceLang);

    setText("");
    setTranslation(null);

    setSelectedWord(null);

    setCorrectedText("");
    setLanguageMatch(true);

    setTranslationId(null);
  }


  async function handleTranslate() {

    if (!text.trim()) return;

    const result = await translateText({
      text,
      source_lang: sourceLang,
      target_lang: targetLang,
    });

    setTranslation(result);

    setSelectedWord(null);

    setCorrectedText(result.corrected_text || "");

    setLanguageMatch(result.language_match ?? true);

    setTranslationId(result.id);
  }

  function handleKeyDown(e) {

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleTranslate();
    }
  }


  function copyTranslation() {

    if (!translation?.translation) return;

    navigator.clipboard.writeText(
      translation.translation
    );
  }


  async function applyCorrection() {

    if (!correctedText) return;

    setText(correctedText);

    const result = await translateText({
      text: correctedText,
      source_lang: sourceLang,
      target_lang: targetLang,
    });

    setTranslation(result);

    setSelectedWord(null);

    setCorrectedText(
      result.corrected_text || ""
    );

    setLanguageMatch(
      result.language_match ?? true
    );

    setTranslationId(result.id);
  }


  function handleWordClick(clickedWord) {

    if (!translation?.synonym_groups) return;

    const cleanClicked = clickedWord.replace(/[.,!?]/g, "");

    const foundGroup = translation.synonym_groups.find(
      (group) =>
        group.words.some(
          (word) =>
            word.toLowerCase() ===
            cleanClicked.toLowerCase()
        )
    );

    if (foundGroup) {

      setSelectedWord({
        current: cleanClicked,
        synonyms: foundGroup.words,
      });
    }
  }


  async function replaceWord(newWord) {

    if (!selectedWord) return;

    const updatedSentence = translation.translation
      .split(" ")
      .map((word) => {

        const clean = word.replace(/[.,!?]/g, "");

        return clean.toLowerCase() ===
          selectedWord.current.toLowerCase()
          ? newWord
          : word;
      })
      .join(" ");

    setTranslation({
      ...translation,
      translation: updatedSentence,
    });

    setSelectedWord({
      current: newWord,
      synonyms: selectedWord.synonyms,
    });

    try {

      await fetch(
        `http://127.0.0.1:8000/history/${translationId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            translated_text: updatedSentence,
          }),
        }
      );

    } catch (error) {

      console.error(
        "Update history error:",
        error
      );
    }
  }

  return (
    <div className="translator-container">

      <h1 className="translator-title">
        Translator
      </h1>

      {/* TOP */}
      <div className="lang-bar">

        <span className="lang-label">
          {sourceLang}
        </span>

        <img
          src={swapIcon}
          alt="Swap"
          onClick={swapLanguages}
          className="swap-icon"
        />

        <span className="lang-label">
          {targetLang}
        </span>

      </div>

      {/* MAIN */}
      <div className="main-content">

        {/* LEFT */}
        <div className="panel">

          {/* CORRECTED */}
          {(!languageMatch || correctedText) && (

            <div className="correction-box">

              {!languageMatch && (
                <div className="wrong-lang-alert">
                  Wrong language detected
                </div>
              )}

              {correctedText && (
                <div>

                  <div className="correction-label">
                    Corrected:
                  </div>

                  <button
                    onClick={applyCorrection}
                    className="correction-btn"
                  >
                    {correctedText}
                  </button>

                </div>
              )}

            </div>
          )}

          <textarea
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
            onKeyDown={handleKeyDown}
            placeholder="Write text..."
            className="text-input"
          />

          <button
            onClick={handleTranslate}
            className="translate-btn"
          >
            Translate
          </button>

        </div>

        {/* RIGHT */}
        <div className="panel">

          {/* COPY */}
          <div className="copy-header">

            <button
              onClick={copyTranslation}
              className="copy-btn"
            >

              <img
                src={copyIcon}
                alt="Copy"
                className="copy-icon"
              />

            </button>

          </div>

          {/* TRANSLATION */}
          <div className="translation-output">

            {translation?.translation
              ?.split(" ")
              .map((word, index) => {

                const isSelected =
                  selectedWord?.current
                    ?.toLowerCase() ===
                  word.replace(/[.,!?]/g, "")
                    .toLowerCase();

                return (

                  <span
                    key={index}
                    onClick={() =>
                      handleWordClick(word)
                    }
                    className={`trans-word ${
                      isSelected ? "active" : ""
                    }`}
                  >
                    {word}{" "}
                  </span>
                );
              })}

          </div>

          {/* SYNONYMS */}
          {selectedWord && (

            <div className="synonyms-section">

              <div className="synonyms-title">
                Synonyms
              </div>

              <div className="synonyms-list">

                {selectedWord.synonyms.map(
                  (synonym, i) => {

                    const isActive =
                      synonym.toLowerCase() ===
                      selectedWord.current
                        .toLowerCase();

                    return (

                      <button
                        key={i}
                        onClick={() =>
                          replaceWord(synonym)
                        }
                        className={`synonym-btn ${
                          isActive ? "active" : ""
                        }`}
                      >
                        {synonym}
                      </button>
                    );
                  }
                )}

              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}