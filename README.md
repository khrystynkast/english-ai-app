# English AI App

AI-powered desktop application for translation, slang analysis, and English learning built with React, FastAPI, Gemini AI, and Electron.

---

# ✨ Features

## 🌍 Translator
- English ↔ Polish translation
- AI grammar correction
- Word synonym replacement
- Interactive word selection
- Translation history
- Editable translations saved automatically

## 🧠 Slang Analyzer
- Explains slang words and phrases
- Converts slang → formal language
- Generates slang alternatives
- Usage examples and explanations
- Separate slang history

## 🖥 Desktop Application
- Built with Electron
- Runs locally on macOS
- Backend starts automatically
- Modern responsive UI

---

# 🛠 Technologies

## Frontend
- React
- Vite
- JavaScript
- CSS

## Backend
- Python
- FastAPI
- SQLAlchemy
- SQLite
- Gemini API

## Desktop
- Electron
- Electron Builder

---

# 📁 Project Structure

```bash
english-ai-app/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── db.py
│   │   ├── config.py
│   │   │
│   │   ├── models/
│   │   │   └── translation.py
│   │   │
│   │   ├── routes/
│   │   │   ├── translate.py
│   │   │   ├── history.py
│   │   │   └── slang.py
│   │   │
│   │   ├── services/
│   │   │   ├── gemini_service.py
│   │   │   ├── history_service.py
│   │   │   └── slang_service.py
│   │   │
│   │   └── schemas.py
│   │
│   ├── requirements.txt
│   └── .venv/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── App.jsx
│   │
│   ├── public/
│   ├── dist/
│   ├── vite.config.js
│   └── package.json
│
├── electron/
│   ├── main.js
│   ├── preload.js
│   ├── icon.icns
│   └── package.json
│
├── README.md
│
└── .gitignore

```

---

# 🚀 Installation

## 1. Clone Repository

```bash
git clone <repository-url>
cd english-ai-app
```

---

# ⚙ Backend Setup

## Create virtual environment

```bash
cd backend
python3 -m venv .venv
```

## Activate virtual environment

### macOS/Linux

```bash
source .venv/bin/activate
```

### Windows

```bash
.venv\Scripts\activate
```

## Install dependencies

```bash
pip install -r requirements.txt
```

---

# 🔑 Gemini API Key

Create `.env` file inside `backend/`

```env
GEMINI_API_KEY=your_api_key_here
```

---

# ▶ Run Backend

```bash
uvicorn app.main:app --reload
```

Backend will run on:

```bash
http://127.0.0.1:8000
```

---

# 💻 Frontend Setup

## Install dependencies

```bash
cd frontend
npm install
```

---

# ▶ Run Frontend

```bash
npm run dev
```

Frontend will run on:

```bash
http://localhost:5173
```

---

# 🖥 Electron Setup

## Install Electron dependencies

```bash
cd electron
npm install
```

---

# ▶ Run Desktop App (Development)

```bash
npm start
```

Electron will:

- start FastAPI backend
- load React frontend
- open desktop window

---

# 📦 Production Build

## Build frontend

```bash
cd frontend
npm run build
```

---

# ▶ Run Electron with Production Build

```bash
cd electron
npm start
```

---

# 🏗 Build macOS Application

```bash
cd electron
npm run build
```

Generated files:

```bash
electron/dist/
```

---

# 📜 History System

The application supports:

- Translator history
- Slang history
- Dynamic history tabs

---

# 🎨 UI Features

- Modern UI
- Glassmorphism cards
- Responsive design
- AI-style animations
- Sidebar navigation

---

# 🐞 Troubleshooting

## White Screen in Electron

### vite.config.js

```js
export default defineConfig({
  base: './'
})
```

---

## Electron Path Fix

```js
win.loadFile(
  path.join(__dirname, "../frontend/dist/index.html")
)
```

---

# 👩‍💻 Author

Khrystyna Stepan
