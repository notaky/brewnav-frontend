'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import RecipeToolbar from '../../recipe-toolbar';
import { useRecipeData, type Recipe } from '@/lib/recipes';
import {
  advance,
  currentStep,
  formatTime,
  toggle,
  type Clock,
} from '@/lib/extraction';

export default function ExtractionPage() {
  const { id } = useParams<{ id: string }>();
  const result = useRecipeData<Recipe>('/' + id);
  return (
    <div className="extraction">
      <RecipeToolbar backHref={'/recipes/' + id} backLabel="レシピ詳細に戻る" />
      {result?.data ? (
        <Extraction key={id} recipe={result.data} />
      ) : (
        <p role={result?.error ? 'alert' : 'status'}>
          {result?.error || '読み込み中…'}
        </p>
      )}
    </div>
  );
}

function Extraction({ recipe }: { recipe: Recipe }) {
  const [clock, setClock] = useState<Clock | null>(null);
  const current = clock && currentStep(recipe.steps, clock.elapsed);
  const paused = clock?.lastTick === null;
  const running = !!current && !paused;
  const total = recipe.steps.reduce((sum, step) => sum + step.duration, 0);
  const step = current && recipe.steps[current.index];

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      const now = performance.now();
      setClock((previous) => previous && advance(previous, now));
    }, 100);
    return () => window.clearInterval(timer);
  }, [running]);

  function handleClick() {
    const now = performance.now();
    setClock((previous) =>
      previous ? toggle(previous, now) : { elapsed: 0, lastTick: now }
    );
  }
  return (
    <></>
  )
}