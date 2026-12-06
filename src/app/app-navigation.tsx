import Link from 'next/link';

const symbols = {
  coffee: (
    <path d="M6 3v2m4-2v2m4-2v2M3 8h14v5a7 7 0 0 1-14 0z M17 9h1.5a3 3 0 0 1 0 6H17M2 21h17" />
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
  back: <path d="m15 5-7 7 7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  pause: <path d="M9 6v12M15 6v12" strokeWidth="3" />,
  play: <path d="m8 5 11 7-11 7z" fill="currentColor" />,
  chevron: <path d="m9 5 7 7-7 7" />,
};

export function Icon({ name }: { name: keyof typeof symbols }) {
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

export function AppTabs({
  active,
}: {
  active: 'home' | 'recipes' | 'history' | 'hub';
}) {
  return (
    <nav aria-label="メインメニュー" className="app-tabs">
      <Link
        href="/"
        aria-label="レシピ"
        title="レシピ"
        aria-current={
          active === 'home'
            ? 'page'
            : active === 'recipes'
              ? 'location'
              : undefined
        }
      >
        <Icon name="coffee" />
      </Link>
      <Link
        href="/history"
        aria-label="履歴"
        title="履歴"
        aria-current={active === 'history' ? 'page' : undefined}
      >
        <Icon name="clock" />
      </Link>
      <Link
        href="/hub"
        aria-label="設定"
        title="設定"
        aria-current={active === 'hub' ? 'page' : undefined}
      >
        <Icon name="more" />
      </Link>
    </nav>
  );
}
