'use client';
import RecipeToolbar from './recipe-toolbar';
import Link from 'next/link';
import { Icon } from '../app-navigation';
import { useRecipeData, type RecipeSummary } from '@/lib/recipes';
export default function RecipesPage() {
  const result = useRecipeData<RecipeSummary[]>('');
  return (
    <>
      <RecipeToolbar backHref="/" backLabel="トップページに戻る">
        <Link
          className="toolbar-icon"
          href="/recipes/new"
          aria-label="レシピを新規作成"
          title="レシピを新規作成"
        >
          <Icon name="plus" />
        </Link>
      </RecipeToolbar>
      <h1>レシピ</h1>
      {!result ? (
        <p role="status">読み込み中…</p>
      ) : result.error ? (
        <p role="alert">{result.error}</p>
      ) : result.data?.length ? (
        <ul className="app-menu">
          {result.data.map((r) => (
            <li key={r.id}>
              <Link className="app-row" href={'/recipes/' + r.id}>
                <span className="app-tile">
                  <Icon name="coffee" />
                </span>
                <span>{r.name}</span>
                <Icon name="chevron" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="panel">
          レシピはまだありません。右上の「＋」から最初のレシピを登録できます。
        </p>
      )}
    </>
  );
}
