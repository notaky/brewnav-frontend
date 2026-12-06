import { AppTabs } from '../app-navigation';

export const metadata = { title: '履歴' };

export default function HistoryPage() {
  return (
    <div className="app-page">
      <main className="app-content">
        <h1>履歴</h1>
        <p>準備中</p>
      </main>
      <AppTabs active="history" />
    </div>
  );
}
