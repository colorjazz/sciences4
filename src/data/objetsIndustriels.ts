/**
 * objetsIndustriels.ts
 * ------------------------------------------------------------------
 * Banque d'objets techniques RÉELS (pas d'invention, pas de géométrie
 * procédurale) — chacun est l'une des 5 fiches « Objets industriels »
 * du dépôt sœur colorjazz/sciences4_3d (Three.js vanilla, hors de ce
 * bundle React, déployé sur https://sciences3d.netlify.app). Contrairement
 * à objetsAssembles.ts (géométrie 3D React bespoke via AssemblyScene3D),
 * l'exploration 3D de ces objets est affichée par iframe (voir `url` et
 * PartieC.tsx) — ce fichier ne fournit donc que la fonction globale, une
 * courte présentation et les sous-questions notées, écrites à la main à
 * partir des faits RÉELS déjà présents dans chaque fiche (mécanismes
 * explicitement classés transmission/transformation, liaison,
 * matériau, fonctions électriques — jamais inventés, jamais laissés à
 * Gemini, même principe que liaisonsEngine.ts et materiauxEngine.ts).
 * Toute catégorie dont le fait n'était pas clairement déterminable a
 * été omise plutôt que devinée.
 *
 * Les sous-questions de circuit électrique sont volontairement ABSENTES
 * d'ici : elles sont générées par construireSousQuestionsCircuit() dans
 * analyseGenerator.ts à partir de `circuitElectrique`, exactement comme
 * pour la banque objetsAssembles.ts — pas de doublon entre une question
 * de circuit écrite ici et une générée automatiquement sur le même
 * composant.
 * ------------------------------------------------------------------
 */

import type { SousQuestionNotee, CircuitElectrique } from "../types/question";

const URL_BASE_ATELIER = "https://sciences3d.netlify.app/industriels";

export interface ObjetIndustriel {
  id: string;
  nom: string;
  url: string;
  fonctionGlobale: string;
  descriptionObjet: string;
  questions: SousQuestionNotee[];
  circuitElectrique?: CircuitElectrique;
}

export const BANQUE_OBJETS_INDUSTRIELS: ObjetIndustriel[] = [
  {
    id: "roadster",
    nom: "le Roadster volant électrique à propulseurs de sustentation (SpaceX)",
    url: `${URL_BASE_ATELIER}/roadster.html`,
    fonctionGlobale:
      "Transporter un conducteur par propulsion électrique au sol, avec un système auxiliaire de sustentation par tuyères à gaz froid.",
    descriptionObjet:
      "Un véhicule électrique inspiré d'un concept Tesla/SpaceX : propulsion par moteur électrique et engrenages, direction par pignon-crémaillère, et un système auxiliaire de compression de gaz pour la sustentation.",
    questions: [
      {
        id: "mec1-classification",
        typeReponse: "choix-unique",
        enonce:
          "Le mécanisme formé par le pignon moteur (7) et la roue de sortie (8) est-il un mécanisme de transmission ou de transformation du mouvement ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "transmission", texte: "Transmission du mouvement" },
          { id: "transformation", texte: "Transformation du mouvement" },
        ],
        bonneOptionId: "transmission",
        explication:
          "C'est un mécanisme de transmission : l'entrée (rotation du pignon) et la sortie (rotation de la roue) sont de même nature, seule la vitesse change.",
      },
      {
        id: "mec1-rapport-vitesse",
        typeReponse: "numerique",
        demandeDemarche: false,
        enonce: "Quel est le rapport de vitesse entre le pignon moteur (7, 12 dents) et la roue de sortie (8, 36 dents) ?",
        bareme: { pointsMax: 1 },
        reponseAttendue: 0.33,
        toleranceRelative: 0.02,
        explication:
          "Rapport de vitesse = dents(entrée) / dents(sortie) = 12 / 36 ≈ 0,33 — la roue de sortie tourne 3 fois plus lentement, mais avec 3 fois plus de couple.",
      },
      {
        id: "mec2-type-mouvement",
        typeReponse: "choix-unique",
        enonce:
          "Le système pignon-crémaillère de la direction (3) transforme la rotation du volant en quel type de mouvement de la crémaillère ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "translation", texte: "Translation rectiligne" },
          { id: "rotation", texte: "Rotation continue" },
          { id: "va-et-vient", texte: "Mouvement de va-et-vient irrégulier (came)" },
        ],
        bonneOptionId: "translation",
        explication:
          "Le pignon, solidaire du volant, engrène la crémaillère et la fait coulisser en translation rectiligne transversale, ce qui oriente les roues avant.",
      },
      {
        id: "mec3-interaction",
        typeReponse: "texte-libre",
        enonce:
          "Comment le mouvement de rotation du moteur auxiliaire (M₂) est-il transformé par le compresseur à bielle-manivelle (10) pour comprimer l'azote ?",
        bareme: { pointsMax: 2 },
        criteresCorrection: [
          "la rotation du moteur devient un mouvement de va-et-vient (translation alternative) du piston",
          "ce mouvement comprime le gaz dans le cylindre",
        ],
        reponseModele:
          "La rotation du moteur M₂ fait tourner la manivelle, ce qui entraîne la bielle et transforme ce mouvement en un va-et-vient rectiligne du piston à l'intérieur du cylindre, ce qui comprime l'azote.",
        explication:
          "Le système bielle-manivelle convertit une rotation continue en un mouvement de translation alternative (va-et-vient) du piston, qui comprime le gaz à chaque course.",
      },
      {
        id: "liaison-batterie",
        typeReponse: "mots-banque",
        enonce: "Le bloc-batterie (pièce 4) est fixé au châssis par boulonnage. Complète les deux caractéristiques de cette liaison.",
        bareme: { pointsMax: 2 },
        banqueMots: ["démontable", "indémontable", "rigide", "élastique"],
        emplacements: [
          { id: "montage", libelle: "Cette liaison est", motAttendu: "démontable" },
          { id: "rigidite", libelle: "et elle est", motAttendu: "rigide" },
        ],
        explication:
          "Le boulonnage permet de retirer le bloc-batterie sans l'endommager (démontable) ; une fois serré, l'assemblage ne prévoit aucun jeu ni déformation (rigide).",
      },
      {
        id: "materiau-cables",
        typeReponse: "texte-libre",
        enonce: "Les câbles conducteurs à haute tension de ce véhicule ont une âme en cuivre. Nomme une propriété de ce matériau qui justifie ce choix.",
        bareme: { pointsMax: 1 },
        criteresCorrection: ["excellente conductibilité électrique"],
        reponseModele: "Le cuivre est un excellent conducteur électrique.",
        explication:
          "Propriété clé de ce matériau : excellente conductibilité électrique — essentielle pour acheminer un courant haute tension avec un minimum de pertes.",
      },
    ],
    circuitElectrique: {
      composants: [
        { id: "batterie", symbole: "pile", nom: "Bloc-batterie Lithium-ion (4)", fonctionElectrique: "alimentation" },
        { id: "fusible", symbole: "fusible", nom: "Fusible (5)", fonctionElectrique: "protection" },
        { id: "pedale", symbole: "interrupteur-poussoir", nom: "Pédale d'accélérateur (2)", fonctionElectrique: "commande" },
        { id: "moteur1", symbole: "moteur", nom: "Moteur électrique de propulsion M₁ (6)", fonctionElectrique: "transformation-energie" },
      ],
    },
  },
  {
    id: "main-optimus",
    nom: "la main droite bionique d'Optimus (Tesla Bot)",
    url: `${URL_BASE_ATELIER}/optimus.html`,
    fonctionGlobale: "Saisir, tenir et soulever un objet grâce à une pince motorisée pouce-doigts.",
    descriptionObjet:
      "Une main robotique bionique, actionnée par des moteurs électriques logés dans l'avant-bras, se referme sur un objet cylindrique pour le saisir et le soulever.",
    questions: [
      {
        id: "opt-mecanisme1-type",
        typeReponse: "choix-unique",
        enonce: "Le système formé par la roue dentée et la vis sans fin (pièce 7) est-il un mécanisme de transmission ou de transformation du mouvement ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "transmission", texte: "Transmission du mouvement" },
          { id: "transformation", texte: "Transformation du mouvement" },
        ],
        bonneOptionId: "transmission",
        explication:
          "C'est un mécanisme de transmission : l'entrée et la sortie sont toutes deux des rotations (la vis sans fin entraîne la roue dentée). Il réduit la vitesse d'un facteur 20 et, étant irréversible, il bloque le retour : la main garde sa force de serrage même lorsque le moteur est coupé.",
      },
      {
        id: "opt-mecanisme2-type",
        typeReponse: "choix-unique",
        enonce: "Le système vis et écrou (pièce 8) qui tire les câbles-tendons est-il un mécanisme de transmission ou de transformation du mouvement ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "transmission", texte: "Transmission du mouvement" },
          { id: "transformation", texte: "Transformation du mouvement" },
        ],
        bonneOptionId: "transformation",
        explication: "C'est un mécanisme de transformation : la rotation de la vis filetée est convertie en translation rectiligne de l'écrou, qui tire ensuite les câbles-tendons.",
      },
      {
        id: "opt-interaction",
        typeReponse: "texte-libre",
        enonce: "Comment le mouvement produit par la roue et vis sans fin (7) est-il utilisé par le système vis et écrou (8) ?",
        bareme: { pointsMax: 2 },
        criteresCorrection: [
          "la rotation réduite en sortie du réducteur (7) devient l'entrée du système vis-écrou (8)",
          "le système vis-écrou (8) transforme cette rotation en translation de l'écrou tire-câble",
        ],
        reponseModele:
          "La rotation ralentie que produit la roue et vis sans fin entraîne directement la vis du système vis-écrou, qui la transforme en un déplacement en ligne droite de l'écrou tire-câble.",
        explication:
          "La sortie en rotation du premier mécanisme (7) devient l'entrée du second (8), qui la convertit en translation : c'est cette translation de l'écrou qui tire les câbles-tendons (9) jusqu'aux doigts.",
      },
      {
        id: "opt-liaison",
        typeReponse: "mots-banque",
        enonce: "La coque d'avant-bras (1) est assemblée par une liaison d'encastrement entre ses deux demi-coques. Complète les deux caractéristiques de cette liaison.",
        bareme: { pointsMax: 2 },
        banqueMots: ["démontable", "indémontable", "rigide", "élastique"],
        emplacements: [
          { id: "montage", libelle: "Cette liaison est", motAttendu: "démontable" },
          { id: "rigidite", libelle: "et elle est", motAttendu: "rigide" },
        ],
        explication: "Les demi-coques sont assemblées par vis (démontable, sans les endommager) et l'assemblage ne prévoit aucun jeu ni déformation (rigide).",
      },
      {
        id: "opt-materiau",
        typeReponse: "texte-libre",
        enonce: "Pourquoi utilise-t-on des ressorts hélicoïdaux (11) pour ramener les doigts et le pouce en position ouverte, plutôt qu'une pièce rigide ?",
        bareme: { pointsMax: 2 },
        criteresCorrection: ["leur élasticité leur permet d'emmagasiner de l'énergie en s'étirant, puis de la restituer pour revenir en position"],
        reponseModele:
          "Grâce à leur élasticité, les ressorts emmagasinent de l'énergie potentielle élastique quand les doigts se referment, puis la restituent pour les ramener automatiquement en extension.",
        explication: "Propriété clé : l'élasticité — le ressort se déforme sous la traction puis reprend sa forme, ce qu'une pièce rigide ne pourrait pas faire.",
      },
    ],
    circuitElectrique: {
      composants: [
        { id: "batterie", symbole: "pile", nom: "Bloc-batterie Lithium-ion 48 V (4)", fonctionElectrique: "alimentation" },
        { id: "fusible", symbole: "fusible", nom: "Fusible de protection (5)", fonctionElectrique: "protection" },
        { id: "interrupteur", symbole: "interrupteur-levier", nom: "Interrupteur principal (3)", fonctionElectrique: "commande" },
        { id: "moteur", symbole: "moteur", nom: "Moteurs électriques sans balais (6)", fonctionElectrique: "transformation-energie" },
      ],
    },
  },
  {
    id: "mechazilla",
    nom: "la tour de capture à bras-pinces « Mechazilla » (SpaceX)",
    url: `${URL_BASE_ATELIER}/mechazilla.html`,
    fonctionGlobale: "Capturer en plein vol un propulseur de fusée revenant se poser verticalement, puis le lever ou l'abaisser le long d'une tour de lancement.",
    descriptionObjet:
      "Une tour de lancement doit pouvoir soulever un propulseur de plusieurs centaines de tonnes, puis le rattraper en plein vol lors de son retour, à l'aide de deux bras-pinces mobiles.",
    questions: [
      {
        id: "mecha-reducteur-type",
        typeReponse: "choix-unique",
        enonce: "Le réducteur à roue dentée et vis sans fin (pièce 7) est-il un mécanisme de transmission ou de transformation du mouvement ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "transmission", texte: "Transmission du mouvement" },
          { id: "transformation", texte: "Transformation du mouvement" },
        ],
        bonneOptionId: "transmission",
        explication:
          "C'est un mécanisme de transmission : l'entrée (rotation de la vis sans fin) et la sortie (rotation de la roue dentée) sont toutes deux des rotations — seules leur vitesse et leur couple changent.",
      },
      {
        id: "mecha-reducteur-irreversible",
        typeReponse: "choix-unique",
        enonce: "Si le moteur de treuillage (pièce 6) s'arrête soudainement pendant que le propulseur est suspendu, que se passe-t-il ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "redescend-lent", texte: "Le chariot redescend lentement" },
          { id: "bloque", texte: "Le chariot reste bloqué en place" },
          { id: "chute-libre", texte: "Le chariot descend en chute libre" },
        ],
        bonneOptionId: "bloque",
        explication:
          "Le réducteur roue et vis sans fin est irréversible : la vis peut entraîner la roue, mais le poids du propulseur (environ 250 tonnes) ne peut pas faire tourner la vis en sens inverse. Le chariot reste donc bloqué en place.",
      },
      {
        id: "mecha-vis-ecrou-type",
        typeReponse: "choix-unique",
        enonce: "Le système vis et écrou à bielles (pièce 9) qui actionne les bras-pinces est-il un mécanisme de transmission ou de transformation du mouvement ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "transmission", texte: "Transmission du mouvement" },
          { id: "transformation", texte: "Transformation du mouvement" },
        ],
        bonneOptionId: "transformation",
        explication:
          "C'est un mécanisme de transformation : la rotation de la vis filetée devient une translation rectiligne de l'écrou, qui fait ensuite pivoter les deux bras-pinces par l'intermédiaire des bielles.",
      },
      {
        id: "mecha-vitesse-reducteur",
        typeReponse: "numerique",
        demandeDemarche: true,
        enonce: "Le moteur de treuillage (pièce 6) entraîne la vis sans fin à 1200 tr/min. Le réducteur a un rapport de réduction de 1:24 (Z = 24 dents). Quelle est la vitesse de rotation de la roue dentée (pièce 7) ?",
        bareme: { pointsMax: 2 },
        uniteAttendue: "tr/min",
        reponseAttendue: 50,
        toleranceRelative: 0.02,
        explication: "ω(roue) = ω(vis) / Z = 1200 / 24 = 50 tr/min.",
      },
      {
        id: "mecha-guidage-chariot",
        typeReponse: "choix-unique",
        enonce: "Comment le chariot élévateur (pièce 2) se déplace-t-il le long du pylône (pièce 1) ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "pivot", texte: "Liaison pivot (il tourne sur un axe)" },
          { id: "translation", texte: "Guidage en translation (il coulisse)" },
          { id: "encastrement", texte: "Liaison d'encastrement (il est fixe)" },
        ],
        bonneOptionId: "translation",
        explication:
          "Le chariot est guidé en translation rectiligne verticale le long des 4 colonnes du pylône, par des patins à galets — il coulisse, il ne tourne pas et il n'est pas fixe.",
      },
      {
        id: "mecha-ressort-propriete",
        typeReponse: "texte-libre",
        enonce: "Les ressorts hélicoïdaux (pièce 12) se compriment lors de l'impact du propulseur à son retour. Quelle propriété mécanique de ces ressorts justifie ce rôle d'amortisseur ?",
        bareme: { pointsMax: 1 },
        criteresCorrection: ["élasticité"],
        reponseModele: "Élasticité",
        explication:
          "Les ressorts sont élastiques : ils emmagasinent de l'énergie potentielle élastique en se comprimant sous l'impact, puis reprennent leur longueur initiale sans se déformer de façon permanente.",
      },
    ],
    circuitElectrique: {
      composants: [
        { id: "c1", symbole: "pile", nom: "Banc d'accumulateurs (4)", fonctionElectrique: "alimentation" },
        { id: "c2", symbole: "fusible", nom: "Fusible (5)", fonctionElectrique: "protection" },
        { id: "c3", symbole: "interrupteur-levier", nom: "Pupitre à interrupteur (3)", fonctionElectrique: "commande" },
        { id: "c4", symbole: "moteur", nom: "Moteur de treuillage (6)", fonctionElectrique: "transformation-energie" },
      ],
    },
  },
  {
    id: "perseverance",
    nom: "le rover Perseverance (NASA)",
    url: `${URL_BASE_ATELIER}/perseverance.html`,
    fonctionGlobale: "Explorer un terrain extraterrestre (lunaire ou martien) et prélever des échantillons de roche par forage.",
    descriptionObjet: "Ce rover à six roues est équipé d'un bras robotisé porteur d'une foreuse carotteuse, alimenté par un générateur thermoélectrique embarqué.",
    questions: [
      {
        id: "perseverance-transmission",
        typeReponse: "choix-unique",
        enonce: "Le système d'engrenages droits (Z₁ = 12 dents → Z₂ = 36 dents) qui entraîne les roues motrices est-il un mécanisme de transmission ou de transformation du mouvement ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "transmission", texte: "Transmission du mouvement" },
          { id: "transformation", texte: "Transformation du mouvement" },
        ],
        bonneOptionId: "transmission",
        explication:
          "C'est un mécanisme de TRANSMISSION : le pignon moteur fait tourner la roue menée en conservant un mouvement de rotation — seules la vitesse et le couple changent, jamais le type de mouvement.",
      },
      {
        id: "perseverance-rapport-vitesse",
        typeReponse: "numerique",
        demandeDemarche: false,
        enonce: "Le pignon moteur (Z₁) a 12 dents et la roue menée (Z₂) en a 36. Quel est le rapport de vitesse entre l'entrée (moteur) et la sortie (roue) de ce train d'engrenages ?",
        bareme: { pointsMax: 2 },
        reponseAttendue: 0.33,
        toleranceRelative: 0.02,
        explication:
          "Rapport de vitesse = dents(entrée) / dents(sortie) = 12 / 36 ≈ 0,33. La roue tourne donc 3 fois moins vite que le moteur, ce qui triple le couple disponible pour franchir les obstacles du terrain.",
      },
      {
        id: "perseverance-transformation",
        typeReponse: "choix-unique",
        enonce: "La glissière à vis et écrou qui fait descendre la foreuse vers le sol est-elle un mécanisme de transmission ou de transformation du mouvement ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "transmission", texte: "Transmission du mouvement" },
          { id: "transformation", texte: "Transformation du mouvement" },
        ],
        bonneOptionId: "transformation",
        explication:
          "C'est un mécanisme de TRANSFORMATION : la rotation de la vis filetée est convertie en un mouvement de translation rectiligne de la foreuse — un changement de TYPE de mouvement, pas seulement de vitesse.",
      },
      {
        id: "perseverance-liaison",
        typeReponse: "mots-banque",
        enonce: "La foreuse-carotteuse combine la rotation d'un trépan avec la percussion d'un ressort hélicoïdal qui travaille en compression. Complète les deux caractéristiques de cette liaison.",
        bareme: { pointsMax: 2 },
        banqueMots: ["démontable", "indémontable", "rigide", "élastique"],
        emplacements: [
          { id: "montage", libelle: "Cette liaison est", motAttendu: "démontable" },
          { id: "rigidite", libelle: "et elle est", motAttendu: "élastique" },
        ],
        explication:
          "Le ressort peut être retiré sans endommager les pièces (démontable) ; il se déforme volontairement sous la charge puis reprend sa forme (élastique) — contrairement à une liaison rigide qui ne prévoit aucun mouvement interne.",
      },
      {
        id: "perseverance-materiau",
        typeReponse: "texte-libre",
        enonce: "Le châssis de ce rover est construit en panneaux d'aluminium. Nomme une propriété de ce matériau qui justifie ce choix pour un véhicule spatial.",
        bareme: { pointsMax: 1 },
        criteresCorrection: ["léger"],
        reponseModele: "léger",
        explication:
          "L'aluminium est un métal non ferreux léger, ce qui réduit la masse totale à envoyer dans l'espace — un facteur critique pour le lancement et l'atterrissage — tout en résistant bien à la corrosion.",
      },
    ],
    circuitElectrique: {
      composants: [
        { id: "mmrtg", symbole: "pile", nom: "Générateur thermoélectrique (MMRTG) et batteries", fonctionElectrique: "alimentation" },
        { id: "fusible", symbole: "fusible", nom: "Fusible", fonctionElectrique: "protection" },
        { id: "relais", symbole: "interrupteur-levier", nom: "Relais / interrupteurs de puissance", fonctionElectrique: "commande" },
        { id: "moteur-roues", symbole: "moteur", nom: "Moteur des roues (M₁)", fonctionElectrique: "transformation-energie" },
      ],
    },
  },
  {
    id: "lisette",
    nom: "le tunnelier Lisette",
    url: `${URL_BASE_ATELIER}/lisette.html`,
    fonctionGlobale: "Creuser un tunnel de métro dans le roc en évacuant les déblais et en posant le revêtement de béton.",
    descriptionObjet:
      "Le tunnelier Lisette, utilisé pour le prolongement de la ligne bleue du métro de Montréal, creuse la roche à l'aide d'une immense roue de coupe rotative, puis évacue les déblais et installe lui-même le revêtement permanent du tunnel.",
    questions: [
      {
        id: "lisette-transmission-type",
        typeReponse: "choix-unique",
        enonce: "Le pignon moteur entraîne la grande couronne dentée de la roue de coupe par un train d'engrenages droits. Ce mécanisme est-il un mécanisme de transmission ou de transformation du mouvement ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "transmission", texte: "Transmission du mouvement" },
          { id: "transformation", texte: "Transformation du mouvement" },
        ],
        bonneOptionId: "transmission",
        explication:
          "Un train d'engrenages fait passer une rotation d'un arbre à un autre sans changer la nature du mouvement (rotation → rotation) : c'est un mécanisme de transmission. Ici, il réduit aussi la vitesse (et augmente le couple) par un rapport de 12/48.",
      },
      {
        id: "lisette-rapport-vitesse",
        typeReponse: "numerique",
        demandeDemarche: false,
        enonce: "Le pignon moteur (12 dents) entraîne la couronne dentée de la roue de coupe (48 dents). Quel est le rapport de vitesse entre le pignon (entrée) et la couronne (sortie) ?",
        bareme: { pointsMax: 1 },
        reponseAttendue: 0.25,
        toleranceRelative: 0.02,
        explication: "Rapport de vitesse = dents(entrée) / dents(sortie) = 12 / 48 = 0,25.",
      },
      {
        id: "lisette-transformation-type",
        typeReponse: "choix-unique",
        enonce: "La vis d'extraction inclinée remonte les déblais rocheux vers le convoyeur. Ce mécanisme est-il un mécanisme de transmission ou de transformation du mouvement ?",
        bareme: { pointsMax: 1 },
        options: [
          { id: "transmission", texte: "Transmission du mouvement" },
          { id: "transformation", texte: "Transformation du mouvement" },
        ],
        bonneOptionId: "transformation",
        explication:
          "La vis d'extraction (vis d'Archimède) reçoit un mouvement de rotation et le convertit en un déplacement en translation des déblais le long de son axe incliné : c'est un mécanisme de transformation du mouvement.",
      },
      {
        id: "lisette-materiau",
        typeReponse: "texte-libre",
        enonce: "Le bouclier qui soutient la cavité excavée est fabriqué en acier haute résistance. Nomme une propriété de ce matériau qui justifie ce choix.",
        bareme: { pointsMax: 1 },
        criteresCorrection: ["grande résistance mécanique"],
        reponseModele: "Grande résistance mécanique",
        explication:
          "L'acier (alliage à base de fer) offre une grande résistance mécanique et une bonne dureté, essentielles pour soutenir une cavité rocheuse fraîchement excavée sous d'énormes contraintes.",
      },
    ],
    circuitElectrique: {
      composants: [
        { id: "alimentation", symbole: "pile", nom: "Poste d'alimentation électrique", fonctionElectrique: "alimentation" },
        { id: "fusible", symbole: "fusible", nom: "Fusible de protection", fonctionElectrique: "protection" },
        { id: "cabine", symbole: "interrupteur-levier", nom: "Interrupteur principal (cabine de pilotage)", fonctionElectrique: "commande" },
        { id: "moteurs", symbole: "moteur", nom: "Moteurs électriques de la roue de coupe", fonctionElectrique: "transformation-energie" },
      ],
    },
  },
];

export function choisirObjetIndustrielAleatoire(): ObjetIndustriel {
  return BANQUE_OBJETS_INDUSTRIELS[Math.floor(Math.random() * BANQUE_OBJETS_INDUSTRIELS.length)];
}
