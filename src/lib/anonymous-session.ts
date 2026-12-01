let initialization: Promise<void> | undefined;

async function initialize() {
  const response = await fetch('/api/anonymous_user', {
    method: 'POST',
    headers: { 'X-Requested-With': 'XMLHttpRequest' },
  });
  if (!response.ok)
    throw new Error('接続できませんでした。もう一度お試しください。');
}

async function initializeOnceAcrossTabs() {
  if (navigator.locks) {
    await navigator.locks.request('anonymous-user', initialize);
  } else {
    await initialize();
  }
}

export function ensureAnonymousSession() {
  initialization ??= initializeOnceAcrossTabs().catch((error) => {
    initialization = undefined;
    throw error;
  });
  return initialization;
}
