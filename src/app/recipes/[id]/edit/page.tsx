'use client';
import RecipeToolbar from '../../recipe-toolbar';
import { useParams } from 'next/navigation';
import { useRecipeData, type Recipe } from '@/lib/recipes';
import RecipeForm from '../../recipe-form';
export default function EditRecipePage() {
  const { id } = useParams<{ id: string }>();
  const result = useRecipeData<Recipe>('/' + id);
  if (result?.data?.recipe_type === 'user')
    return <RecipeForm key={id} recipe={result.data} />;
  return (
    <>
      <RecipeToolbar backHref={'/recipes/' + id} backLabel="レシピ詳細に戻る" />
      <h1>レシピ編集</h1>
      <p>
        {result?.error ||
          (result?.data ? '標準レシピは編集できません。' : '読み込み中…')}
      </p>
    </>
  );
}
