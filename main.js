const { app, BrowserWindow, Menu } = require('electron')

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1100,
    height: 700,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  // Remove File, Edit, View, Window, Help
  Menu.setApplicationMenu(null)

  mainWindow.loadFile('index.html')
}

function showPopup() {
  const popup = new BrowserWindow({
    width: 420,
    height: 220,
    frame: false,
    alwaysOnTop: true,
    resizable: false,
    minimizable: false,
    maximizable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  popup.loadFile('popup.html')
}

app.whenReady().then(() => {
  createWindow()

  // Abre o pop-up depois de 2 segundos
  setTimeout(() => {
    showPopup()
  }, 2000)
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
