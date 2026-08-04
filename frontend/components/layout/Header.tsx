import { APP_NAME } from '@/constants';

export function Header() {
  return (
    <header className="app-header border-bottom">
      <div className="container py-3">
        <span className="fw-semibold">{APP_NAME}</span>
      </div>
    </header>
  );
}
