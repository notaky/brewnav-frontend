'use client';

import { useEffect } from 'react';
import { ensureAnonymousSession } from '@/lib/anonymous-session';

export default function AnonymousUserBootstrap() {
  useEffect(() => {
    ensureAnonymousSession().catch(() =>
      console.warn('匿名ユーザーの初期化に失敗しました')
    );
  }, []);
  return null;
}
