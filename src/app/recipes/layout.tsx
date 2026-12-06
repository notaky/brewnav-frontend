import { AppTabs } from '../app-navigation';
import './recipes.css';
export default function RecipesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="app-page">
      <main className="app-content recipe-content">{children}</main>
      <AppTabs active="recipes" />
    </div>
  );
}
