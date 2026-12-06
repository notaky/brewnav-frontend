'use client';
import RecipeToolbar from '../recipe-toolbar';
import Link from 'next/link';
import { Icon } from '../../app-navigation';
import { useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { recipeRequest, useRecipeData, type Recipe } from '@/lib/recipes';

export default function RecipePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const result = useRecipeData<Recipe>('/' + id);
  const actions = useRef<HTMLDialogElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function remove() {
    setBusy(true);
    try {
      await recipeRequest('/' + id, { method: 'DELETE' });
      dialog.current?.close();
      router.replace('/recipes');
    } catch {
      setError('削除できませんでした。もう一度お試しください。');
      setBusy(false);
    }
  }
  const recipe = result?.data;
  return (
    <>
      <RecipeToolbar backHref="/recipes" backLabel="レシピ一覧に戻る">
        {recipe?.recipe_type === 'user' && (
          <>
            <button
              className="toolbar-icon"
              type="button"
              aria-label="レシピの操作"
              aria-haspopup="dialog"
              onClick={() => actions.current?.showModal()}
            >
              <Icon name="more" />
            </button>
            <dialog
              ref={actions}
              className="recipe-actions"
              aria-label="レシピの操作"
              onClick={(event) => {
                if (event.target === event.currentTarget)
                  actions.current?.close();
              }}
            >
              <div className="action-list">
                <button type="button" disabled title="準備中">
                  お気に入り登録
                </button>
                <Link href={'/recipes/' + id + '/edit'}>レシピ編集</Link>
                <button
                  className="danger-text"
                  type="button"
                  onClick={() => {
                    actions.current?.close();
                    setError('');
                    dialog.current?.showModal();
                  }}
                >
                  レシピ削除
                </button>
              </div>
            </dialog>
          </>
        )}
      </RecipeToolbar>
      <h1>{recipe?.name ?? 'レシピ詳細'}</h1>
      {recipe ? (
        <>
          <p className="description">{recipe.description}</p>
          <dl className="amounts">
            <div>
              <dt>豆の量</dt>
              <dd>{recipe.coffee_amount} g</dd>
            </div>
            <div>
              <dt>お湯の量</dt>
              <dd>
                {recipe.steps.reduce((sum, s) => sum + s.water_amount, 0)} ml
              </dd>
            </div>
          </dl>
          {recipe.preparation && (
            <section className="panel">
              <h2>準備</h2>
              <p>{recipe.preparation}</p>
            </section>
          )}
          <h2>抽出工程</h2>
          <ol className="steps">
            {recipe.steps.map((s, i) => (
              <li key={i}>
                <strong>ステップ {i + 1}</strong>
                <p>
                  {s.duration} 秒 · 注湯 {s.water_amount} ml
                </p>
                {s.memo && <p>{s.memo}</p>}
              </li>
            ))}
          </ol>
          <div className="extraction-start">
            <Link
              className="primary brew-action"
              href={`/recipes/${id}/extraction`}
            >
              <Icon name="play" />
              抽出開始
            </Link>
          </div>
          <dialog
            ref={dialog}
            className="delete-confirmation"
            aria-labelledby="delete-title"
            aria-describedby="delete-recipe-name"
            onCancel={(e) => {
              if (busy) e.preventDefault();
            }}
          >
            <h2 id="delete-title">レシピを削除しますか？</h2>
            <span id="delete-recipe-name" className="sr-only">
              {recipe.name}
            </span>
            {error && <p role="alert">{error}</p>}
            <div className="buttons">
              <button disabled={busy} onClick={() => dialog.current?.close()}>
                キャンセル
              </button>
              <button
                className="confirm-delete"
                disabled={busy}
                onClick={remove}
              >
                {busy ? '削除中…' : '削除'}
              </button>
            </div>
          </dialog>
        </>
      ) : (
        <p role={result?.error ? 'alert' : 'status'}>
          {result?.error || '読み込み中…'}
        </p>
      )}
    </>
  );
}
