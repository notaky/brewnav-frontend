import Link from 'next/link';
import { AppTabs, Icon } from './app-navigation';

export default function Home() {
  return (
    <div className="app-page">
      <main className="app-content">
        <h1>Brew Nav</h1>
        <nav aria-label="レシピメニュー" className="app-menu">
          {(
            [
              ['clock', '最後に使用したレシピ'],
              ['star', 'お気に入り'],
            ] as const
          ).map(([icon, label]) => (
            <button key={icon} type="button" disabled className="app-row">
              <span className="app-tile">
                <Icon name={icon} />
              </span>
              <span>{label}</span>
              <small>準備中</small>
            </button>
          ))}
          <Link href="/recipes" className="app-row">
            <span className="app-tile">
              <Icon name="coffee" />
            </span>
            <span>レシピ</span>
            <Icon name="chevron" />
          </Link>
        </nav>
      </main>
      <AppTabs active="home" />
    </div>
  );
}
