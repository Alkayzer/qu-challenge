try {
  if (globalThis.crypto && (globalThis.crypto as any).subtle) {
    delete (globalThis as any).crypto;
  }
} catch {} 