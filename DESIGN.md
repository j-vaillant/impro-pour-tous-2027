---
name: "Impro pour tous 2027"
description: "Une campagne civique fictive qui transforme le groupe d’impro en projet commun."
colors:
  civic-navy: "#0c2850"
  civic-navy-raised: "#173a68"
  ballot-coral: "#e94e42"
  ballot-coral-dark: "#b92f2c"
  ballot-coral-hover: "#d83f36"
  paper: "#f7f5ef"
  white: "#ffffff"
  ink: "#101923"
  muted-on-navy: "#d7e3f0"
  muted-on-paper: "#4b5663"
  civic-rule: "#a9b5c2"
  focus-yellow: "#ffce4a"
typography:
  display:
    fontFamily: "Archivo Black, sans-serif"
    fontSize: "clamp(3.2rem, 7.3vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo Black, sans-serif"
    fontSize: "clamp(2.3rem, 5vw, 4.8rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  label:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.03em"
rounded:
  square: "0"
  seal: "50%"
spacing:
  xs: "0.4rem"
  sm: "0.8rem"
  md: "1.2rem"
  lg: "2rem"
  xl: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.ballot-coral}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.8rem 1.15rem"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.ballot-coral-hover}"
    textColor: "{colors.white}"
    rounded: "{rounded.square}"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.civic-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.8rem 1.15rem"
    height: "50px"
  nav-cta:
    backgroundColor: "{colors.civic-navy}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.7rem 1rem"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "0.75rem 0.9rem"
    height: "52px"
  parody-notice:
    backgroundColor: "{colors.civic-navy}"
    textColor: "{colors.muted-on-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.4rem 0.7rem"
  assembly-cell:
    backgroundColor: "{colors.white}"
    textColor: "{colors.civic-navy}"
    rounded: "{rounded.square}"
    padding: "1.2rem"
    height: "155px"
  declaration-panel:
    backgroundColor: "{colors.civic-navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.square}"
    padding: "clamp(1.7rem, 4vw, 3rem)"
---

# Design System: Impro pour tous 2027

## Overview

**Creative North Star: "L’Assemblée en affiche"**

Le système emprunte le sérieux graphique d’une campagne nationale française pour défendre une idée volontairement plus humaine : rejoindre un groupe d’impro. Il fonctionne comme une affiche civique devenue interface, avec de grands mots d’ordre, des aplats francs, des filets administratifs et une assemblée d’initiales qui remplace la figure du candidat solitaire.

La composition est sobre, directe et chaleureuse. Elle garde une densité éditoriale maîtrisée, une géométrie rectangulaire et des contrastes nets, tandis que le corail et les formulations légèrement absurdes empêchent l’ensemble de devenir froid ou réellement partisan.

**Key Characteristics:**

- Affiche civique monumentale, sans iconographie électorale réaliste.
- Bleu institutionnel, papier chaud et corail de bulletin.
- Titres condensés en capitales, texte courant calme et très lisible.
- Surfaces plates, filets francs et assemblées modulaires d’initiales.
- Interaction locale qui fait du visiteur un membre visible du groupe.

## Colors

La palette met en tension une autorité civique profonde, la chaleur matérielle du papier et un corail rare mais décisif pour l’action.

### Primary

- **Bleu civique** (`civic-navy`): fond héroïque, panneaux institutionnels, navigation d’action et structure des filets.
- **Bleu civique relevé** (`civic-navy-raised`): variation plus claire réservée aux hiérarchies secondaires sur fond sombre.

### Secondary

- **Corail de bulletin** (`ballot-coral`): appels à l’action, bandes de ralliement, cellules remarquables et accents éditoriaux.
- **Corail de bulletin sombre** (`ballot-coral-dark`): texte accentué sur papier et états où le corail principal serait trop lumineux.
- **Corail d’action** (`ballot-coral-hover`): réponse de survol des actions corail.

### Tertiary

- **Jaune de dépouillement** (`focus-yellow`): focus clavier et sélection de texte, jamais décoration d’ambiance.

### Neutral

- **Papier chaud** (`paper`): fond général, légèrement cassé pour éviter la froideur numérique.
- **Blanc bulletin** (`white`): cartes, formulaires, texte sur corail et surfaces de contraste.
- **Encre** (`ink`): texte principal sur fonds clairs.
- **Brume sur bleu** (`muted-on-navy`): paragraphes et notes secondaires sur bleu civique.
- **Encre atténuée** (`muted-on-paper`): texte secondaire sur papier ou blanc.
- **Filet civique** (`civic-rule`): séparations secondaires et repères discrets.

**The Ballot Coral Rule.** Le corail signale une décision, un ralliement ou une cellule remarquable ; il ne devient jamais un fond décoratif continu sans rôle éditorial.

**The Yellow Means Keyboard Rule.** Le jaune appartient au focus et à la sélection afin que l’accessibilité reste immédiatement reconnaissable.

## Typography

**Display Font:** Archivo Black (avec repli sans-serif)
**Body Font:** Public Sans (avec repli sans-serif)

**Character:** Archivo Black donne aux messages la présence compacte d’une affiche de campagne, sans variations de graisse artificielles. Public Sans apporte une voix civique, neutre et accueillante pour la lecture, les formulaires et la navigation.

### Hierarchy

- **Display** (400, `clamp(3.2rem, 7.3vw, 6rem)`, 0.94): slogans héroïques en capitales, limités à des lignes courtes et massives.
- **Headline** (400, `clamp(2.3rem, 5vw, 4.8rem)`, 1): titres de section et grands appels conclusifs.
- **Body** (400, `1rem`, 1.55): lecture courante ; les introductions augmentent ponctuellement jusqu’à `1.35rem` et restent proches de 65 caractères par ligne.
- **Label** (800, `0.82rem`, `0.03em`, capitales): notices, villes, index et langage institutionnel compact.

**The One Display Weight Rule.** Archivo Black reste à son poids natif 400 ; la hiérarchie vient de l’échelle, du cadrage et du contraste, pas d’une fausse gamme de graisses.

**The Short Slogan Rule.** Les capitales monumentales sont réservées aux formulations brèves ; les explications restent en Public Sans et en casse naturelle.

## Layout

Les pages utilisent un conteneur fluide plafonné à 1320px, avec une gouttière minimale de 1.25rem. Les sections principales respirent largement, souvent avec un rythme vertical fluide de `clamp(6rem, 10vw, 10rem)`, puis se resserrent dans les interfaces de déclaration.

La composition alterne de grands couples asymétriques et des grilles bord à bord : héros à deux colonnes, titres avec texte explicatif décentré, promesses en trois colonnes et mesures en mosaïque. À 900px, ces couples se replient en une colonne et les promesses deviennent une liste séparée par des filets. À 640px, les assemblées passent de trois à deux colonnes, les actions se verticalisent et la navigation masque ses liens secondaires tout en conservant l’appel principal.

**The Shared Edge Rule.** Une grille civique est dessinée par des bordures partagées, pas par une collection de cartes flottantes séparées par des gouttières.

## Elevation & Depth

Le système est plat par défaut : la hiérarchie vient des aplats, des bordures et du changement d’échelle. Une seule feuille peut quitter le plan — l’assemblée héroïque — avec une rotation infime et une ombre ample, comme un bulletin posé sur une tribune. Les autres surfaces ne reçoivent pas d’ombre.

### Shadow Vocabulary

- **Feuille de tribune** (`0 24px 60px rgba(0, 0, 0, 0.24)`): uniquement pour l’assemblée blanche dans le héros sombre.

**The One Loose Sheet Rule.** Une seule surface peut sembler physiquement posée ; répéter l’ombre ou la rotation transformerait la campagne civique en collage décoratif.

## Shapes

Les formes sont rectangulaires, franches et sans arrondi. Les champs, boutons, panneaux et cartes utilisent des coins carrés ; leur personnalité vient des proportions et des filets. Le seul cercle est le sceau du mot-symbole, un repère de 2.45rem au contour bleu. Les badges restent également anguleux : ici, l’institutionnel se lit par la netteté, pas par des pilules souples.

**The Square Ballot Rule.** Tout composant interactif ou éditorial reste à rayon nul ; le cercle est réservé au sceau de marque.

## Components

### Buttons

- **Shape:** rectangle franc à rayon nul, hauteur minimale de 50px et graisse 800.
- **Primary:** fond corail de bulletin, texte blanc et padding compact de `0.8rem 1.15rem`.
- **Hover / Focus:** translation verticale de -2px et corail d’action au survol ; contour jaune de 3px avec décalage de 4px au clavier.
- **Light:** fond blanc et texte bleu civique pour les actions posées sur fond sombre.

### Chips

- **Style:** la notice parodique est un cartouche anguleux transparent, bordé d’un bleu moyen, en petit label capitalisé.
- **State:** informative uniquement ; aucun effet de sélection ni silhouette en pilule.

### Cards / Containers

- **Corner Style:** rayon nul et silhouettes rectangulaires.
- **Background:** alternance volontaire de papier, blanc, bleu civique et corail selon le rôle éditorial.
- **Shadow Strategy:** aucune ombre hors de la feuille de tribune du héros.
- **Border:** filets de 1px partagés entre les cellules ; la place ouverte utilise un contour corail discontinu de 2px.
- **Internal Padding:** 1.2rem pour les cellules d’assemblée, 2rem ou davantage pour les mesures éditoriales.

### Inputs / Fields

- **Style:** fond blanc, texte encre, hauteur minimale de 52px, rayon nul et bordure transparente de 2px pour éviter un déplacement au focus.
- **Focus:** la bordure devient jaune et l’outline natif local est supprimé au profit de ce contraste contenu.
- **Error / Disabled:** aucun style distinct n’est actuellement implémenté ; le message vivant sous le formulaire porte le retour de validation.

### Navigation

La navigation est une barre blanche basse et fonctionnelle : mot-symbole bleu à gauche, liens Public Sans gras à droite, soulignement au survol et CTA bleu plein. Sous 900px, seuls le mot-symbole et le CTA restent prioritaires ; sous 640px, le nom long disparaît mais le sceau et l’année demeurent.

### Assembly Grid

L’assemblée est le motif signature. Chaque personne occupe une cellule filetée avec de très grandes initiales Archivo Black et une ville en petit label. Les fonds bleu et corail ponctuent la grille sans simuler de vrais témoignages ; la cellule ouverte est en papier, bordée de pointillés corail, puis la nouvelle personne entre par un dévoilement horizontal de 650ms, annulé si le mouvement réduit est demandé.

## Do's and Don'ts

### Do:

- **Do** utiliser les aplats et les filets partagés pour créer la hiérarchie avant d’ajouter un effet de profondeur.
- **Do** garder les slogans courts, massifs et en capitales, puis revenir à Public Sans pour toute explication.
- **Do** réserver le corail aux décisions, aux ralliements et aux exceptions visibles dans une grille.
- **Do** maintenir un focus jaune de 3px clairement décalé sur tous les contrôles clavier.
- **Do** représenter le collectif par des initiales, des villes et des places ouvertes plutôt que par de faux portraits ou témoignages.

### Don't:

- **Don't** arrondir les boutons, champs, panneaux ou badges ; le rayon nul est une signature du système.
- **Don't** distribuer des ombres à toutes les surfaces ; seule la feuille de tribune peut flotter.
- **Don't** utiliser le jaune de focus comme couleur décorative ou marketing.
- **Don't** transformer chaque bloc en carte autonome avec une gouttière : les cellules doivent partager leurs filets.
- **Don't** laisser l’esthétique de campagne suggérer une candidature réelle ; la notice parodique et la voix collective doivent rester explicites.
