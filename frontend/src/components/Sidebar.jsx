import { useState } from "react";
import "../styles/Sidebar.css";

import translatorIcon from "../assets/translator.png";
import slangIcon from "../assets/slang.png";
import historyIcon from "../assets/history.png";

export default function Sidebar({ activePage, setActivePage }) {
  const [open, setOpen] = useState(false);

  const menu = [
    { key: "translate", label: "Translator", icon: translatorIcon },
    { key: "slang", label: "Slang", icon: slangIcon },
    { key: "history", label: "History", icon: historyIcon },
  ];

  return (
    <div
      className={`sidebar ${open ? "open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="sidebar-menu">
        {menu.map((item) => (
          <button
            key={item.key}
            onClick={() => setActivePage(item.key)}
            className={`sidebar-item ${
              activePage === item.key ? "active" : ""
            }`}
          >
            <img src={item.icon} alt="" className="sidebar-icon" />

            {open && <span className="sidebar-label">{item.label}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
