import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Impro pour tous 2027, accueil">
        <span className="wordmark-mark" aria-hidden="true">I</span>
        <span>Impro pour tous</span>
        <b>2027</b>
      </Link>
      <nav aria-label="Navigation principale">
        <Link href="/mode-demploi">Mode d’emploi</Link>
        <Link className="nav-cta" href="/#rejoindre">Rejoindre</Link>
      </nav>
    </header>
  );
}
