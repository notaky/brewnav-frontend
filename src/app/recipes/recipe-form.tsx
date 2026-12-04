'use client';
import RecipeToolbar from './recipe-toolbar';
import { useRouter } from 'next/navigation';
import { useRef, useState, type FormEvent } from 'react';
import { recipeRequest, type Recipe } from '@/lib/recipes';

export default function RecipeForm({ recipe }: { recipe?: Recipe }) {
  const router = useRouter();
  const [steps, setSteps] = useState(() =>
    (recipe?.steps ?? [{ duration: '', water_amount: '', memo: '' }]).map(
      (s, key) => ({
        key,
        duration: String(s.duration),
        water: String(s.water_amount),
        memo: s.memo ?? '',
      })
    )
  );
  const nextKey = useRef(steps.length);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const back = recipe ? '/recipes/' + recipe.id : '/recipes';
  function change(
    key: number,
    field: 'water' | 'duration' | 'memo',
    value: string
  ) {
    setSteps((rows) =>
      rows.map((row) => (row.key === key ? { ...row, [field]: value } : row))
    );
  }
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const fields = new FormData(e.currentTarget);
    setBusy(true);
    setError('');
    try {
      const response = await recipeRequest(recipe ? '/' + recipe.id : '', {
        method: recipe ? 'PATCH' : 'POST',
        body: JSON.stringify({
          recipe: {
            name: fields.get('name'),
            description: fields.get('description'),
            coffee_amount: Number(fields.get('coffee_amount')),
            preparation: fields.get('preparation'),
            steps: steps.map((s) => ({
              duration: Number(s.duration),
              water_amount: Number(s.water),
              memo: s.memo,
            })),
          },
        }),
      });
      const saved: Recipe = await response.json();
      router.replace('/recipes/' + saved.id);
    } catch (e) {
      setBusy(false);
      setError(e instanceof Error ? e.message : '保存できませんでした。');
    }
  }
  return (
    <>
      <RecipeToolbar
        backHref={back}
        backLabel={recipe ? 'レシピ詳細に戻る' : 'レシピ一覧に戻る'}
      />
      <h1>{recipe ? 'レシピ編集' : 'レシピ新規作成'}</h1>
      <form onSubmit={save}>
        <fieldset disabled={busy} className="fields">
          <div className="panel">
            <label>
              レシピ名
              <input name="name" defaultValue={recipe?.name} required />
            </label>
            <label>
              簡単な説明
              <textarea
                name="description"
                defaultValue={recipe?.description}
                required
              />
            </label>
          </div>
          <div className="panel numeric">
            <label>
              豆の量（g）
              <input
                name="coffee_amount"
                type="number"
                min="1"
                max="2147483647"
                required
                defaultValue={recipe?.coffee_amount}
              />
            </label>
            <div>
              お湯の量（合計）
              <strong>
                {steps.reduce((sum, s) => sum + Number(s.water), 0)} ml
              </strong>
            </div>
          </div>
          <label className="panel">
            準備（任意）
            <textarea name="preparation" defaultValue={recipe?.preparation} />
          </label>
          {steps.map((s, i) => (
            <fieldset className="panel" key={s.key}>
              <legend>ステップ {i + 1}</legend>
              <div className="numeric">
                <label>
                  時間（秒）
                  <input
                    type="number"
                    min="1"
                    max="2147483647"
                    required
                    value={s.duration}
                    onChange={(e) => change(s.key, 'duration', e.target.value)}
                  />
                </label>
                <label>
                  注湯量（ml）
                  <input
                    type="number"
                    min="0"
                    max="2147483647"
                    required
                    value={s.water}
                    onChange={(e) => change(s.key, 'water', e.target.value)}
                  />
                </label>
              </div>
              <label>
                メモ（任意）
                <textarea
                  value={s.memo}
                  onChange={(e) => change(s.key, 'memo', e.target.value)}
                />
              </label>
              {steps.length > 1 && (
                <button
                  className="remove-step"
                  type="button"
                  onClick={() =>
                    setSteps((rows) => rows.filter((row) => row.key !== s.key))
                  }
                >
                  ステップ {i + 1} を削除
                </button>
              )}
            </fieldset>
          ))}
          <button
            type="button"
            onClick={() => {
              const key = nextKey.current++;
              setSteps((rows) => [
                ...rows,
                { key, duration: '', water: '', memo: '' },
              ]);
            }}
          >
            ＋ ステップを追加
          </button>
          {error && <p role="alert">{error}</p>}
          <button className="primary" type="submit">
            {busy ? '保存中…' : 'レシピを保存'}
          </button>
        </fieldset>
      </form>
    </>
  );
}
