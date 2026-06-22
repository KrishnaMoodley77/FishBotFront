const { contextBridge } = require('electron');

// Expose a safe API to the renderer (Angular) process
contextBridge.exposeInMainWorld('electronAPI', {
  // You can add IPC communication methods here later if needed
});