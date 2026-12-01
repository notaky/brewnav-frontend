import Link from 'next/link';
import './home.css';

const symbols = {
  book: (
    <path d="M3 5.5c3.5-1.4 6.5-1 9 1 2.5-2 5.5-2.4 9-1v13c-3.5-1.4-6.5-1-9 1-2.5-2-5.5-2.4-9-1z M12 6.5v13" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  star: (
    <path d="m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.9z" />
  ),
  more: (
    <g fill="currentColor" stroke="none">
      <circle cx="5" cy="12" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
    </g>
  ),
  chevron: <path d="m9 5 7 7-7 7" />,
};

function Icon({ name }: { name: keyof typeof symbols }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {symbols[name]}
    </svg>
  );
}

export default function Home() {
  return (
    <div className="home-page">
      <main className="home-content">
        <h1>CalmDrip</h1>
        <nav aria-label="レシピメニュー" className="home-menu">
          {(
            [
              ['clock', '最後に使用したレシピ'],
              ['star', 'お気に入り'],
            ] as const
          ).map(([icon, label]) => (
            <button key={icon} type="button" disabled className="home-row">
              <span className="home-tile">
                <Icon name={icon} />
              </span>
              <span>{label}</span>
              <small>準備中</small>
            </button>
          ))}
          <Link href="/recipes" className="home-row">
            <span className="home-tile">
              <Icon name="book" />
            </span>
            <span>レシピ</span>
            <Icon name="chevron" />
          </Link>
        </nav>
      </main>
      <nav aria-label="メインメニュー" className="home-tabs">
        <Link href="/" aria-label="レシピ" title="レシピ" aria-current="page">
          <Icon name="book" />
        </Link>
        <button type="button" aria-label="履歴" title="履歴" disabled>
          <Icon name="clock" />
        </button>
        <button type="button" aria-label="その他" title="その他" disabled>
          <Icon name="more" />
        </button>
      </nav>
    </div>
  );
}
