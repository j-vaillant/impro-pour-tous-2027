import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Le projet collectif" };

export default function ProgrammePage() {
  return (
    <main id="contenu" className="inner-page">
      <header className="page-hero">
        <h1>Ce que nous voulons remettre au centre.</h1>
        <p className="page-intro">
          Pas la performance. Pas la répartie parfaite. Le plaisir simple de connaître un groupe,
          d’avoir un rendez-vous et de fabriquer quelque chose qui n’existait pas cinq minutes plus tôt.
        </p>
      </header>

      <section className="programme-grid">
        <article className="measure measure-wide">
          <span>Engagement majeur</span>
          <h2>Garantir un rendez-vous où l’on est attendu.</h2>
          <p>
            Dans une semaine trop pleine et parfois un peu solitaire, l’atelier devient un point fixe.
            On y vient pour jouer, mais aussi parce que le groupe remarque quand on est là.
          </p>
        </article>
        <article className="measure">
          <h2>Le droit de ne pas savoir.</h2>
          <p>Une scène commence sans réponse préparée. Le doute n’est pas un retard : c’est le terrain commun.</p>
        </article>
        <article className="measure measure-coral">
          <h2>L’écoute avant le bon mot.</h2>
          <p>Ce qui fait avancer une histoire, ce n’est pas de briller seul. C’est de rendre l’idée de l’autre possible.</p>
        </article>
        <article className="measure measure-dark">
          <h2>Une place pour les tempéraments discrets.</h2>
          <p>On peut observer, essayer, rater doucement et recommencer. La confiance se construit à plusieurs vitesses.</p>
        </article>
        <article className="measure">
          <h2>Des souvenirs sans agenda partagé.</h2>
          <p>Des personnages improbables, des fous rires et cette scène impossible à expliquer le lendemain : le patrimoine du groupe.</p>
        </article>
      </section>

      <section className="programme-close">
        <h2>Le programme vous ressemble ? Il manque votre présence.</h2>
        <Link className="button button-primary" href="/#rejoindre">Je me déclare partant·e</Link>
      </section>
    </main>
  );
}
