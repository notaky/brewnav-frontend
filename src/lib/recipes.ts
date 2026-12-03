'use client';

import { useEffect, useState } from 'react';
import { ensureAnonymousSession } from './anonymous-session';

export type RecipeSummary = {
  id: number;
  name: string;
  recipe_type: 'user' | 'system';
};
export type Step = {
  duration: number;
  water_amount: number;
  memo: string | null;
};
export type Recipe = RecipeSummary & {
  description: string;
  coffee_amount: number;
  preparation: string;
  steps: Step[];
};

// /api/recipes 配下へのリクエストを共通化
export async function recipeRequest(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  await ensureAnonymousSession();
  const response = await fetch('/api/recipes' + path, {
    ...options,
    cache: 'no-store',
    headers: {
      'X-Requested-With': 'XMLHttpRequest',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(
      body?.error || 'リクエストに失敗しました。もう一度お試しください。'
    );
  }
  return response;
}

// 指定した path からJSONデータを取得し、現在の path に一致する結果だけ返す。
export function useRecipeData<T>(path: string) {
  const [result, setResult] = useState<{
    path: string;
    data?: T;
    error?: string;
  }>();
  useEffect(() => {
    let active = true;
    recipeRequest(path)
      .then((response) => response.json() as Promise<T>)
      .then(
        (data) => {
          if (active) setResult({ path, data });
        },
        () => {
          if (active)
            setResult({ path, error: 'レシピを読み込めませんでした。' });
        }
      );
    return () => {
      active = false;
    };
  }, [path]);
  return result?.path === path ? result : undefined;
}
