'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from '@/app/app-navigation';
import RecipeToolbar from '../../recipe-toolbar';
import { useRecipeData, type Recipe } from '@/lib/recipes';
import {
  advance,
  currentStep,
  formatTime,
  toggle,
  type Clock,
} from '@/lib/extraction';
import { useStepSound } from './use-step-sound';
import './extraction.css';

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
  const enableSound = useStepSound(current?.index);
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
    if ((!clock || paused) && recipe.steps.length > 1) enableSound();
    setClock((previous) =>
      previous ? toggle(previous, now) : { elapsed: 0, lastTick: now }
    );
  }

  return (
    <>
      <h1 className="extraction-title">
        {!clock ? '準備' : current ? '抽出' : '完了'}
      </h1>
      <div
        className="extraction-panel"
        key={current?.index ?? (clock ? 'done' : 'preparation')}
      >
        {!clock ? (
          <p className="preparation">
            {recipe.preparation?.trim() ||
              '抽出の準備ができたら、次に進んでください。'}
          </p>
        ) : current && step ? (
          <div className="extraction-step">
            <Progress seconds={current.seconds} duration={step.duration} />
            <div>
              <h2>
                ステップ {current.index + 1}/{recipe.steps.length}
              </h2>
              <p>
                {step.memo?.trim() ||
                  (step.water_amount
                    ? `${step.water_amount} ml 注いでください。`
                    : '注がずに待ちます。')}
              </p>
            </div>
            <p className="extraction-total">
              総経過時間　{formatTime(clock.elapsed / 1000)} /{' '}
              {formatTime(total)}
            </p>
          </div>
        ) : (
          <p className="extraction-done">抽出完了</p>
        )}
      </div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {current && step
          ? `ステップ ${current.index + 1}、注湯 ${step.water_amount} ml。${step.memo ?? ''}`
          : clock
            ? '抽出完了'
            : ''}
      </span>
      {clock && !current ? (
        <Link className="primary brew-action" href="/" replace>
          ホームに戻る
        </Link>
      ) : (
        <button
          type="button"
          className="primary brew-action"
          onClick={handleClick}
        >
          {clock && <Icon name={paused ? 'play' : 'pause'} />}
          {!clock ? '次に進む' : paused ? '再開' : '一時停止'}
        </button>
      )}
    </>
  );
}

function Progress({
  seconds,
  duration,
}: {
  seconds: number;
  duration: number;
}) {
  const elapsed = Math.floor(seconds);
  return (
    <div
      className="step-progress"
      role="progressbar"
      aria-label="ステップの経過時間"
      aria-valuemin={0}
      aria-valuemax={duration}
      aria-valuenow={elapsed}
      aria-valuetext={`${duration}秒中${elapsed}秒`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        fill="none"
        strokeWidth="3.5"
      >
        <circle cx="50" cy="50" r="47" stroke="var(--separator)" />
        <circle
          cx="50"
          cy="50"
          r="47"
          stroke="currentColor"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - seconds / duration}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <span>
        {elapsed} / {duration}
      </span>
    </div>
  );
}
