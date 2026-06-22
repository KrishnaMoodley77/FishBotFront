const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      // Allow microphone access in Electron
      webSecurity: true 
    }
  });

  // Load Angular dev server in dev mode, or built files in production
  const startUrl = process.env.ELECTRON_START_URL || `file://${path.join(__dirname, '../dist/frontend/browser/index.html')}`;
  win.loadURL(startUrl);
}

app.whenReady().then(() => {
  createWindow();
  
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});