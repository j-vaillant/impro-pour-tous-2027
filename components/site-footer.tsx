import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>Impro pour tous 2027</strong>
        <p>Une campagne fictive. Un vrai prétexte pour se retrouver.</p>
      </div>
      <div className="footer-links">
        <Link href="/programme">Notre projet</Link>
        <Link href="/mode-demploi">Commencer</Link>
        <Link href="/#rejoindre">Se déclarer</Link>
      </div>
      <p className="legal">Site parodique indépendant — aucun candidat réel n’a été improvisé pendant sa fabrication.</p>
    </footer>
  );
}
