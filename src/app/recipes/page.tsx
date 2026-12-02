'use client';
import RecipeToolbar from './recipe-toolbar';
import Link from 'next/link';
import { Icon } from '../app-navigation';
export default function RecipesPage() {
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
    </>
  );
}
