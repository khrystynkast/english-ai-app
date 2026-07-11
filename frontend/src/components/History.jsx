import { useEffect, useState } from "react";
import "../styles/History.css";


export default function History() {
  const [history, setHistory] = useState([]);
  const [historyType, setHistoryType] = useState("translator");
  const [expandedId, setExpandedId] = useState(null);
  const [indicatorStyle, setIndicatorStyle] = useState({});

  useEffect(() => {
    setTimeout(() => {
      const activeBtn = document.querySelector(".history-switch .active");
      if (activeBtn) {
        setIndicatorStyle({
          width: activeBtn.offsetWidth + "px",
          height: activeBtn.offsetHeight + "px", 
          transform: `translate(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px)` // Рухаємо по X та Y
        });
      }
    }, 0);
  }, [historyType]);

  async function loadHistory() {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/history/?type=${historyType}`
      );
      const data = await response.json();
      setHistory(data);
    } catch (error) {
      console.error("History error:", error);
    }
  }

  useEffect(() => {
    loadHistory();
  }, [historyType]);

  function toggleExpand(id) {
    setExpandedId(expandedId === id ? null : id);
  }

  return (
    <div className="history-container">
      <div className="history-switch">
        <div className="switch-indicator" style={indicatorStyle}></div>

        <button
          className={historyType === "translator" ? "active" : ""}
          onClick={() => setHistoryType("translator")}
        >
          Translator
        </button>

        <button
          className={historyType === "slang" ? "active" : ""}
          onClick={() => setHistoryType("slang")}
        >
          Slang
        </button>
      </div>

      <div className="history-list">
        {history.map((item) => {
          const slang = item.slang_data ? JSON.parse(item.slang_data) : null;

          return (
            <div key={item.id} className="history-card">

              {/* TRANSLATOR */}
              {historyType === "translator" && (
                <>
                  <div className="history-lang">
                    {item.source_lang} → {item.target_lang}
                  </div>

                  <div className="history-original">{item.input_text}</div>

                  <div className="history-translation">
                    {item.translated_text}
                  </div>
                </>
              )}

              {/* SLANG */}
              {historyType === "slang" && (
                <>
                  <div
                    className="slang-header"
                    onClick={() => toggleExpand(item.id)}
                  >
                    Slang: {item.translated_text}
                  </div>

                  {expandedId === item.id && slang && (
                    <div className="slang-details">
                      <div><strong>Slang:</strong> {slang.slang}</div>
                      <div><strong>Meaning:</strong> {slang.meaning}</div>
                      <div><strong>Explanation:</strong> {slang.explanation}</div>
                      <div><strong>Example:</strong> {slang.example}</div>
                      <div><strong>Formal Version:</strong> {slang.formal_version}</div>

                      <div>
                        <strong>Slang Alternatives:</strong>
                        <ul>
                          {slang.slang_versions?.map((alt, index) => (
                            <li key={index}>{alt.slang} — {alt.note}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </>
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
}
