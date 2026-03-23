export interface Exercise {
  id: string;
  latin: string;
  german: string;
  type: string;
  explanation: string;
  category: "Hauptsatz" | "Nebensatz";
}

export const EXERCISES: Exercise[] = [
  // Hauptsatz
  {
    id: "h1",
    latin: "Eamus!",
    german: "Lasst uns gehen!",
    type: "Hortativ",
    explanation: "Aufforderung an die 1. Person Plural (Konjunktiv Präsens).",
    category: "Hauptsatz"
  },
  {
    id: "h2",
    latin: "Consules id faciant!",
    german: "Die Konsuln mögen das tun!",
    type: "Jussiv",
    explanation: "Aufforderung an die 3. Person (Konjunktiv Präsens).",
    category: "Hauptsatz"
  },
  {
    id: "h3",
    latin: "Utinam valeat!",
    german: "Möge es ihm gut gehen!",
    type: "Optativ",
    explanation: "Erfüllbarer Wunsch der Gegenwart (Konjunktiv Präsens).",
    category: "Hauptsatz"
  },
  {
    id: "h4",
    latin: "Ne hoc feceris!",
    german: "Tu das nicht!",
    type: "Prohibitiv",
    explanation: "Verneinter Befehl an die 2. Person (ne + Konjunktiv Perfekt).",
    category: "Hauptsatz"
  },
  {
    id: "h5",
    latin: "Hoc nemo credat.",
    german: "Das dürfte wohl niemand glauben.",
    type: "Potentialis",
    explanation: "Möglichkeitsform (Konjunktiv Präsens).",
    category: "Hauptsatz"
  },
  {
    id: "h6",
    latin: "Quid faciam?",
    german: "Was soll ich tun?",
    type: "Deliberativ",
    explanation: "Zweifelnde/überlegende Frage (Konjunktiv Präsens).",
    category: "Hauptsatz"
  },
  {
    id: "h7",
    latin: "Quid vita sine te esset?",
    german: "Was wäre das Leben ohne dich?",
    type: "Irrealis",
    explanation: "Nicht wirklichkeitstreue Aussage der Gegenwart (Konjunktiv Imperfekt).",
    category: "Hauptsatz"
  },
  // Nebensatz
  {
    id: "n1",
    latin: "Te moneo, ut bono animo sis!",
    german: "Ich mahne dich, dass du guten Mutes bist!",
    type: "ut-Satz (Begehrsatz)",
    explanation: "Begehrsatz nach Verben des Mahnens/Befehlens (ut + Konjunktiv).",
    category: "Nebensatz"
  },
  {
    id: "n2",
    latin: "Tam fessus sum, ut nihil facere possim.",
    german: "Ich bin so müde, dass ich nichts tun kann.",
    type: "ut-Satz (Konsekutiv)",
    explanation: "Konsekutivsatz (Folge) nach Signalwörtern wie 'tam' (so).",
    category: "Nebensatz"
  },
  {
    id: "n3",
    latin: "Te moneo, ne id facias!",
    german: "Ich mahne dich, dass du das nicht tust!",
    type: "ne-Satz",
    explanation: "Verneinter Begehrsatz (damit nicht/dass nicht).",
    category: "Nebensatz"
  },
  {
    id: "n4",
    latin: "Cum ille redisset, Dionysius captus est.",
    german: "Als jener zurückgekehrt war, wurde Dionysius ergriffen.",
    type: "cum-Satz (Historicum)",
    explanation: "Cum narrativum/historicum (als/nachdem) mit Konjunktiv Imperfekt/Plusquamperfekt.",
    category: "Nebensatz"
  },
  {
    id: "n5",
    latin: "Si hoc dicas, erres.",
    german: "Wenn du das sagen solltest, dürftest du dich wohl irren.",
    type: "si-Satz (Potentialis)",
    explanation: "Bedingungssatz im Potentialis (Konjunktiv Präsens/Perfekt).",
    category: "Nebensatz"
  },
  {
    id: "n6",
    latin: "Si hoc fecisses, te laudarem.",
    german: "Wenn du das getan hättest, würde ich dich loben.",
    type: "si-Satz (Irrealis)",
    explanation: "Bedingungssatz im Irrealis (Plusquamperfekt = Verg. / Imperfekt = Ggw.).",
    category: "Nebensatz"
  },
  {
    id: "n7",
    latin: "Quaesivit, quid faceret Caesar.",
    german: "Er fragte, was Caesar tue.",
    type: "Indirekte Frage",
    explanation: "Nebensatz eingeleitet durch ein Fragewort (quid).",
    category: "Nebensatz"
  },
  {
    id: "n8",
    latin: "Cum multi adessent, tamen tacuerunt.",
    german: "Obwohl viele anwesend waren, schwiegen sie dennoch.",
    type: "cum-Satz (Konzessiv)",
    explanation: "Cum concessivum (obwohl) mit Konjunktiv.",
    category: "Nebensatz"
  },
  {
    id: "n9",
    latin: "Non dubito, quin veniat.",
    german: "Ich zweifle nicht, dass er kommt.",
    type: "quin-Satz",
    explanation: "Satz mit 'quin' nach verneinten Ausdrücken des Zweifelns.",
    category: "Nebensatz"
  },
  {
    id: "n10",
    latin: "Misi legatos, qui pacem peterent.",
    german: "Ich schickte Gesandte, damit sie um Frieden bäten.",
    type: "Relativsatz (Final)",
    explanation: "Relativsatz mit finalem Nebensinn (Zweck).",
    category: "Nebensatz"
  },
  {
    id: "n11",
    latin: "Timeo, ne veniat.",
    german: "Ich fürchte, dass er kommt.",
    type: "Furchtsatz (ne)",
    explanation: "Nach Verben des Fürchtens bedeutet 'ne' = dass.",
    category: "Nebensatz"
  },
  {
    id: "n12",
    latin: "Timeo, ut veniat.",
    german: "Ich fürchte, dass er nicht kommt.",
    type: "Furchtsatz (ut)",
    explanation: "Nach Verben des Fürchtens bedeutet 'ut' = dass nicht.",
    category: "Nebensatz"
  }
];

export const RULES = {
  hauptsatz: [
    { title: "Hortativ", rule: "Selbstaufforderung (1. Pers. Pl. Präs.): Eamus! - Lasst uns gehen!" },
    { title: "Jussiv", rule: "Befehl an die 3. Person (Präs.): Consules faciant! - Die Konsuln sollen tun!" },
    { title: "Optativ", rule: "Wunsch: (utinam) valeat! - Möge er gesund sein! (Präsens = erfüllbar; Imperfekt = unerfüllbar Ggw.)" },
    { title: "Prohibitiv", rule: "Verneinter Befehl (2. Pers.): Ne hoc feceris! - Tu das nicht! (ne + Konj. Perfekt)" },
    { title: "Potentialis", rule: "Möglichkeit: Hoc nemo credat. - Das dürfte wohl niemand glauben. (Präs./Perf.)" },
    { title: "Irrealis", rule: "Nicht-Wirklichkeit: Quid esset? - Was wäre? (Impf. = Ggw; Plqupf. = Verg.)" },
    { title: "Deliberativ", rule: "Zweifelnde Frage: Quid faciam? - Was soll ich tun? (1. Pers. Präs./Impf.)" }
  ],
  nebensatz: [
    { title: "ut-Sätze", rule: "Final (damit), Konsekutiv (dass/so dass), Begehrsatz (dass)." },
    { title: "ne-Sätze", rule: "Verneinter Final-/Begehrsatz (damit nicht / dass nicht)." },
    { title: "Furchtsätze", rule: "Nach 'timeo': ne = dass; ut = dass nicht." },
    { title: "cum-Sätze", rule: "Narrativ (als/nachdem), Kausal (da/weil), Konzessiv (obwohl)." },
    { title: "si-Sätze", rule: "Bedingungssätze im Potentialis oder Irrealis." },
    { title: "Indirekte Fragen", rule: "Eingeleitet durch Fragewörter (quis, quid, cur, ubi...)." },
    { title: "quin-Sätze", rule: "Nach verneinten Ausdrücken des Zweifelns/Hinderns." },
    { title: "Relativsätze", rule: "Mit Nebensinn (final, kausal, konsekutiv, konzessiv)." }
  ]
};

export const FORMS = [
  { tense: "Konj. Präsens", a: "laud-e-m", others: "vide-a-m", esse: "sim", velle: "velim" },
  { tense: "Konj. Imperfekt", all: "Infinitiv Präsens + Endung (laudare-m)", esse: "essem", velle: "vellem" },
  { tense: "Konj. Perfekt", all: "Perfektstamm + -erim, -eris...", esse: "fuerim" },
  { tense: "Konj. Plusquamperfekt", all: "Infinitiv Perfekt Aktiv + Endung (laudavisse-m)", esse: "fuissem" }
];
