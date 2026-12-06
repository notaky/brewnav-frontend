import { AppTabs } from '../app-navigation';

export const metadata = { title: '設定' };

export default function HubPage() {
  return (
    <div className="app-page">
      <main className="app-content">
        <h1>設定</h1>
        <p>準備中</p>
      </main>
      <AppTabs active="hub" />
    </div>
  );
}
