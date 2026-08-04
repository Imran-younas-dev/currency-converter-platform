export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="app-footer border-top mt-auto">
      <div className="container py-3">
        <p className="mb-0 small app-muted">&copy; {year} Currency Converter Platform</p>
      </div>
    </footer>
  );
}
