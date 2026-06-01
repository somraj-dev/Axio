import { contextBridge, ipcRenderer } from 'electron';

/**
 * AxioVital Provider Environment — Preload Script
 * Exposes safe APIs to the renderer process via contextBridge.
 * No direct Node.js or Electron access is given to the renderer.
 */

const api = {
  window: {
    minimize: () => ipcRenderer.invoke('window:minimize'),
    maximize: () => ipcRenderer.invoke('window:maximize'),
    close: () => ipcRenderer.invoke('window:close'),
    isMaximized: () => ipcRenderer.invoke('window:isMaximized') as Promise<boolean>,
  },
  system: {
    getInfo: () =>
      ipcRenderer.invoke('system:getInfo') as Promise<{
        platform: string;
        arch: string;
        version: string;
        electronVersion: string;
        nodeVersion: string;
        chromeVersion: string;
      }>,
    getHardwareId: () => ipcRenderer.invoke('system:getHardwareId') as Promise<string>,
  },
  license: {
    getStored: () => ipcRenderer.invoke('license:getStored'),
    store: (data: unknown) => ipcRenderer.invoke('license:store', data),
    clear: () => ipcRenderer.invoke('license:clear'),
  },
  preferences: {
    get: (key: string) => ipcRenderer.invoke('preferences:get', key),
    set: (key: string, value: unknown) => ipcRenderer.invoke('preferences:set', key, value),
  },
};

contextBridge.exposeInMainWorld('axiovital', api);

export type AxioVitalAPI = typeof api;
