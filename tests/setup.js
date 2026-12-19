import '@testing-library/jest-dom/vitest';
import { randomUUID } from 'node:crypto';

if (!globalThis.crypto?.randomUUID) {
  Object.defineProperty(globalThis, 'crypto', {
    value: { randomUUID },
    configurable: true,
  });
}

// jsdom only implements requestAnimationFrame when pretendToBeVisual is set,
// so provide a small polyfill for the Tab-key cursor handling in App.
if (!globalThis.requestAnimationFrame) {
  globalThis.requestAnimationFrame = (cb) =>
    setTimeout(() => cb(Date.now()), 0);
  globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
}

// Node 25+ defines its own `localStorage` global, which is undefined unless
// Node runs with --localstorage-file. Vitest keeps it instead of jsdom's, so
// put jsdom's storage back.
if (!globalThis.localStorage && globalThis.jsdom) {
  Object.defineProperty(globalThis, 'localStorage', {
    value: globalThis.jsdom.window.localStorage,
    configurable: true,
  });
}
