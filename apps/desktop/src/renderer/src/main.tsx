import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import '../src/styles/globals.css';

// Fallback mock for window.axiovital if running in browser or preload failed to load
if (typeof window !== 'undefined' && !window.axiovital) {
  console.warn('window.axiovital is not defined. Initializing mock environment API.');
  (window as any).axiovital = {
    window: {
      minimize: async () => console.log('Mock: minimize window'),
      maximize: async () => console.log('Mock: maximize window'),
      close: async () => console.log('Mock: close window'),
      isMaximized: async () => false,
    },
    system: {
      getInfo: async () => ({
        platform: 'browser',
        arch: 'x64',
        version: '1.0.0',
        electronVersion: 'N/A',
        nodeVersion: 'N/A',
        chromeVersion: 'N/A',
      }),
      getHardwareId: async () => {
        let hwId = localStorage.getItem('mock_hardware_id');
        if (!hwId) {
          hwId = 'hw-' + Math.random().toString(36).substring(2, 15);
          localStorage.setItem('mock_hardware_id', hwId);
        }
        return hwId;
      },
    },
    license: {
      getStored: async () => {
        const data = localStorage.getItem('mock_license_data');
        return data ? JSON.parse(data) : null;
      },
      store: async (data: any) => {
        localStorage.setItem('mock_license_data', JSON.stringify(data));
        return true;
      },
      clear: async () => {
        localStorage.removeItem('mock_license_data');
        return true;
      },
    },
    preferences: {
      get: async (key: string) => {
        const data = localStorage.getItem(`pref_${key}`);
        return data ? JSON.parse(data) : null;
      },
      set: async (key: string, value: any) => {
        localStorage.setItem(`pref_${key}`, JSON.stringify(value));
        return true;
      },
    },
  };
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
