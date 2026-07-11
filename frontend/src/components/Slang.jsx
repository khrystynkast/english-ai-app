import { useState } from "react";
import "../styles/Slang.css";

import copyIcon from "../assets/copy.png";

export default function Slang() {
  const [text, setText] = useState("");
  const [sourceLang, setSourceLang] = useState("EN");
  const [targetLang, setTargetLang] = useState("PL");

  const [result, setResult] = useState(null);

  async function analyzeSlang() {
    if (!text.trim()) return;

    const res = await fetch("http://localhost:8000/slang/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        source_lang: sourceLang,
        target_lang: targetLang,
      }),
    });

    const data = await res.json();
    setResult(data);
  }

  function swapLanguages() {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setResult(null);
    setText("");
  }

  function copy(text) {
    navigator.clipboard.writeText(text);
  }

  return (
    <div className="slang-container">
      <h1 className="slang-title">Slang Analyzer</h1>

      {/* LANGUAGE SWITCH */}
      <div className="slang-switch">
        <span>{sourceLang}</span>
        <button className="swap-btn" onClick={swapLanguages}>
          ⇄
        </button>
        <span>{targetLang}</span>
      </div>

    <div className="slang-card">
      <textarea
        className="slang-input"
        placeholder="Write slang or normal word..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="slang-btn" onClick={analyzeSlang}>
        Analyze 
      </button>
    </div>


      {/* RESULT */}
      {result && (
        <div className="slang-output">
          {/* MODE */}
          {result.mode && (
            <div className="slang-mode">
              Mode: <strong>{result.mode}</strong>
            </div>
          )}
          
          {/* SLANG */}
          {result.slang && (
            <div className="slang-block">
              <h3>Slang</h3>
              <p>{result.slang}</p>
            </div>
          )}

          {/* MEANING */}
          {result.meaning && (
            <div className="slang-block">
              <h3>Meaning</h3>
              <p>{result.meaning}</p>
            </div>
          )}

          {/* EXPLANATION */}
          {result.explanation && (
            <div className="slang-block">
              <h3>Explanation</h3>
              <p>{result.explanation}</p>
            </div>
          )}

          {/* EXAMPLE */}
          {result.example && (
            <div className="slang-block">
              <h3>Example</h3>
              <p>{result.example}</p>
            </div>
          )}

          {/* FORMAL VERSION */}
          {result.formal_version && (
            <div className="slang-block">
              <h3>Formal Version</h3>
              <p>{result.formal_version}</p>
            </div>
          )}

          {/* NORMAL → SLANG */}
          {result.slang_versions?.length > 0 && (
            <div className="slang-block">
              <h3>Slang Alternatives</h3>

              {result.slang_versions.map((item, i) => (
                <div key={i} className="slang-alt">
                  <strong>{item.slang}</strong> — {item.note}
                </div>
              ))}
            </div>
          )}

          {/* COPY BUTTON */}
          {result.formal_version && (
            <button
              className="copy-btn"
              onClick={() => copy(result.formal_version)}
            >
              <img src={copyIcon} alt="" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
