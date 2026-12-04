import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Mode d’emploi" };

const steps = [
  {
    label: "Sortir du déni",
    title: "Les mardis, c'était mieux avant",
    text: "Oui, et on rigolait comme des petits fous",
  },
  {
    label: "Renouer",
    title: "On rappelle les copains",
    text: "« Bonjour, tu fais quoi les mardis ? Et zou ! c'est reparti comme en 40",
  },
  {
    label: "Se bouger le popotin",
    title: "Et venir comme on est",
    text: "Même jour, même heure, c'est comme dans la chanson",
  },
];

export default function HowToPage() {
  return (
    <main id="contenu" className="inner-page">
      <header className="page-hero howto-hero">
        <h1>Comment rejoindre le mouvement.</h1>
        <p className="page-intro">
          Aucun formulaire national, aucune audition télévisée. Trois gestes suffisent pour passer de
          « un jour peut-être » à « mardi prochain ».
        </p>
      </header>

      <section className="steps" aria-label="Les quatre étapes pour commencer l’impro">
        {steps.map((step, index) => (
          <article className="step" key={step.label}>
            <div className="step-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
            <div>
              <span>{step.label}</span>
              <h2>{step.title}</h2>
              <p>{step.text}</p>
            </div>
          </article>
        ))}
      </section>


      <section className="programme-close">
        <h2>Vous êtes déjà plus près que jamais.</h2>
        <Link className="button button-primary" href="/#rejoindre">Ajouter ma place au groupe</Link>
      </section>
    </main>
  );
}
