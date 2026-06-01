import { ipcMain, BrowserWindow, app } from 'electron';
import { machineIdSync } from './license';
import { getStore } from './store';

export function registerIpcHandlers(): void {
  // Window controls
  ipcMain.handle('window:minimize', () => {
    BrowserWindow.getFocusedWindow()?.minimize();
  });

  ipcMain.handle('window:maximize', () => {
    const win = BrowserWindow.getFocusedWindow();
    if (win?.isMaximized()) {
      win.unmaximize();
    } else {
      win?.maximize();
    }
  });

  ipcMain.handle('window:close', () => {
    BrowserWindow.getFocusedWindow()?.close();
  });

  ipcMain.handle('window:isMaximized', () => {
    return BrowserWindow.getFocusedWindow()?.isMaximized() ?? false;
  });

  // System info
  ipcMain.handle('system:getInfo', () => {
    return {
      platform: process.platform,
      arch: process.arch,
      version: app.getVersion(),
      electronVersion: process.versions.electron,
      nodeVersion: process.versions.node,
      chromeVersion: process.versions.chrome,
    };
  });

  ipcMain.handle('system:getHardwareId', () => {
    return machineIdSync();
  });

  // License operations
  ipcMain.handle('license:getStored', () => {
    const store = getStore();
    return store.get('license', null);
  });

  ipcMain.handle('license:store', (_event, licenseData: unknown) => {
    const store = getStore();
    store.set('license', licenseData);
    return true;
  });

  ipcMain.handle('license:clear', () => {
    const store = getStore();
    store.delete('license');
    return true;
  });

  // App preferences
  ipcMain.handle('preferences:get', (_event, key: string) => {
    const store = getStore();
    return store.get(`preferences.${key}`, null);
  });

  ipcMain.handle('preferences:set', (_event, key: string, value: unknown) => {
    const store = getStore();
    store.set(`preferences.${key}`, value);
    return true;
  });
}
