import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '../app-navigation';

export default function RecipeToolbar({
  backHref,
  backLabel,
  children,
}: {
  backHref: string;
  backLabel: string;
  children?: ReactNode;
}) {
  return (
    <nav className="recipe-toolbar" aria-label="画面の操作">
      <div className="recipe-toolbar-inner">
        <Link
          className="toolbar-icon"
          href={backHref}
          aria-label={backLabel}
          title={backLabel}
        >
          <Icon name="back" />
        </Link>
        {children}
      </div>
    </nav>
  );
}
