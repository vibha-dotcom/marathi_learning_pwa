const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
function create() {
  const w = new BrowserWindow({
    width: 430, height: 860, minWidth: 360, minHeight: 600,
    backgroundColor: '#17123A', title: 'माझी भाषा',
    icon: path.join(__dirname, 'icons/icon-512.png'),
    webPreferences: { contextIsolation: true }
  });
  w.loadFile('index.html');
}
if (process.platform !== 'darwin') Menu.setApplicationMenu(null);
app.whenReady().then(create);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) create(); });
