const { app, BrowserWindow } = require("electron")
const path = require("path")
const { exec } = require("child_process")

let backendProcess = null

function startBackend() {
  backendProcess = exec(
    "cd ../backend && source .venv/bin/activate && uvicorn app.main:app --host 127.0.0.1 --port 8000"
  )

  backendProcess.stdout?.on("data", (data) => {
    console.log("[BACKEND]", data.toString())
  })

  backendProcess.stderr?.on("data", (data) => {
    console.error("[BACKEND ERROR]", data.toString())
  })
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    show: true,
    icon: path.join(__dirname, "icon.icns"),
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: false,
      nodeIntegration: true
    }
  })

  const indexPath = path.join(__dirname, "../frontend/dist/index.html")
  console.log("Loading:", indexPath)

  win.loadFile(indexPath).catch(err => {
    console.error("LOAD ERROR:", err)
  })

  win.webContents.openDevTools()

  win.webContents.on("did-fail-load", (event, code, desc, url) => {
    console.error("LOAD FAILED:", code, desc, url)
  })

  win.webContents.on("console-message", (event, level, message) => {
    console.log("FRONTEND LOG:", message)
  })
}

app.whenReady().then(() => {
  startBackend()
  createWindow()
})

app.on("window-all-closed", () => {
  if (backendProcess) backendProcess.kill()
  if (process.platform !== "darwin") app.quit()
})
