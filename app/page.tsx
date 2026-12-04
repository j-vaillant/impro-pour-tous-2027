import Link from "next/link";


export default function Home() {
  return (
    <main id="contenu">
      <section className="hero">
        <div className="hero-copy">
          <h1>On ne monte pas sur scène tout seul.</h1>
          <p className="hero-lede">
            À la rentrée 2027, on se retrouve une fois par semaine, pas la peine d'apprendre les prénoms,
            on s'amuse — et parfois, sans l’avoir prévu, on fait un ou deux sketchs potables.s
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#rejoindre">Je me déclare partant·e</a>
          </div>
        </div>
        <div className="hero-assembly" aria-label="Illustration d’un groupe d’impro qui se forme">
          <div className="hero-assembly-head">
            <p>Le comité se forme</p>
            <span>2027</span>
          </div>
          <div className="hero-members">
            <span>Juju<small>Montgeron</small></span>
            <span>Soso<small>Yerres</small></span>
            <span>Sésé<small>Yerres</small></span>
            <span>Titi<small>Yerres</small></span>
            <span className="hero-place">+<small>Votre place</small></span>
          </div>
          <p className="hero-assembly-note">Composition illustrative — le prochain prénom c'est le tiens.</p>
        </div>
      </section>

      <section className="rally-line" aria-label="Mot d’ordre de campagne">
        <span>Un soir par semaine</span>
        <span>Une place pour chacun·e</span>
        <span>Aucun discours préparé</span>
      </section>

      <section className="manifesto" id="projet">
        <div className="manifesto-heading">
          <h2>Notre grande mesure : remettre de la cohérence dans nos semaines.</h2>
          <p>
            Fini les activités exotiques et saugrenues type danses folkloriques ou lancer de haches.
            On revient aux bases.

          </p>
        </div>
        <div className="pledges">
          <article>
            <strong>Se retrouver</strong>
            <p>Le même soir, au même endroit, et dans les bars du coin, parfois.</p>
          </article>
          <article>
            <strong>Jouer</strong>
            <p>Chacun avec son univers et tant pis si on se fait tuer un sketch sur deux.</p>
          </article>
          <article>
            <strong>Avoir sa place</strong>
            <p>Ou se battre pour dans un gros bordel vaguement organisé</p>
          </article>
        </div>
      </section>

      <section className="quote-band">
        <blockquote>
          « Je n'étais pas préparé à l'impro et pourtant  »
        </blockquote>
        <p>— Un anonyme qui n'a pas voulu être cité.</p>
      </section>


      <section className="next-step">
        <div>
          <h2>Comment soutenir la cause ?</h2>
          <p>C'est facile et en quelques étapes.</p>
        </div>
        <Link className="button button-light" href="/mode-demploi">Voir comment commencer</Link>
      </section>
    </main>
  );
}
