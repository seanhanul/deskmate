'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('dm', {
  call: (channel, arg) => ipcRenderer.invoke(channel, arg),
  onFocus: (cb) => ipcRenderer.on('app:focus', () => cb())
});
