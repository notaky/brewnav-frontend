'use client';

import { useParams } from 'next/navigation';
import RecipeToolbar from '../../recipe-toolbar';
import { useRecipeData, type Recipe } from '@/lib/recipes';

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
  return (
    <></>
  )
}