'use client';

import { useEffect, useRef } from 'react';

async function initializeAnonymousUser() {
  const response = await fetch('/api/anonymous_user', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'X-Requested-With': 'XMLHttpRequest' },
  });
  if (!response.ok) throw new Error('匿名ユーザーを初期化できませんでした');
}

export default function AnonymousUserBootstrap() {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    // 初回に複数タブを開いた場合も、最初の応答の Cookie を次の要求で使う。
    const pending = navigator.locks
      ? navigator.locks.request('anonymous-user', initializeAnonymousUser)
      : initializeAnonymousUser();
    pending.catch(() => console.warn('匿名ユーザーの初期化に失敗しました'));
  }, []);

  return null;
}
