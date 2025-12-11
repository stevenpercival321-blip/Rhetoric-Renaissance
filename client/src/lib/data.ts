export interface Figure {
  id: string;
  name: string;
  pronunciation: string;
  definition: string;
  etymology: string;
  example: string;
  exampleSource: string;
  category: "Grammar" | "Rhetoric" | "Logic" | "Pathos" | "Ethos";
  difficulty: "Apprentice" | "Scholar" | "Master";
}

export const figures: Figure[] = [
  {
    id: "alliteration",
    name: "Alliteration",
    pronunciation: "uh-lit-uh-ray-shun",
    definition: "The repetition of the same initial consonant sound in successive words.",
    etymology: "Latin: ad (to) + litera (letter)",
    example: "From forth the fatal loins of these two foes...",
    exampleSource: "Romeo and Juliet, Prologue",
    category: "Rhetoric",
    difficulty: "Apprentice"
  },
  {
    id: "anaphora",
    name: "Anaphora",
    pronunciation: "uh-naf-er-uh",
    definition: "Repetition of a word or phrase at the beginning of successive clauses.",
    etymology: "Greek: ana (back) + pherein (to bear)",
    example: "This royal throne of kings, this sceptered isle, This earth of majesty, this seat of Mars...",
    exampleSource: "Richard II, Act 2, Scene 1",
    category: "Rhetoric",
    difficulty: "Apprentice"
  },
  {
    id: "antithesis",
    name: "Antithesis",
    pronunciation: "an-tith-uh-sis",
    definition: "The juxtaposition of contrasting ideas in balanced phrases.",
    etymology: "Greek: anti (against) + tithenai (to place)",
    example: "To be, or not to be, that is the question.",
    exampleSource: "Hamlet, Act 3, Scene 1",
    category: "Logic",
    difficulty: "Scholar"
  },
  {
    id: "chiasmus",
    name: "Chiasmus",
    pronunciation: "ky-az-muhs",
    definition: "Two corresponding pairs arranged not in parallels (a-b-a-b) but in inverted order (a-b-b-a).",
    etymology: "Greek: from the letter chi (X)",
    example: "Fair is foul, and foul is fair.",
    exampleSource: "Macbeth, Act 1, Scene 1",
    category: "Rhetoric",
    difficulty: "Master"
  },
  {
    id: "epistrophe",
    name: "Epistrophe",
    pronunciation: "ih-pis-truh-fee",
    definition: "Repetition of the same word or group of words at the ends of successive clauses.",
    etymology: "Greek: epi (upon) + strophe (turning)",
    example: "I'll have my bond! Speak not against my bond! I have sworn an oath that I will have my bond!",
    exampleSource: "The Merchant of Venice, Act 3, Scene 3",
    category: "Rhetoric",
    difficulty: "Scholar"
  },
  {
    id: "metaphor",
    name: "Metaphor",
    pronunciation: "met-uh-fawr",
    definition: "Implicit comparison between two unlike things without using 'like' or 'as'.",
    etymology: "Greek: metapherein (to transfer)",
    example: "All the world's a stage, and all the men and women merely players.",
    exampleSource: "As You Like It, Act 2, Scene 7",
    category: "Rhetoric",
    difficulty: "Apprentice"
  },
  {
    id: "oxymoron",
    name: "Oxymoron",
    pronunciation: "ok-si-mawr-on",
    definition: "A figure of speech in which apparently contradictory terms appear in conjunction.",
    etymology: "Greek: oxus (sharp) + moros (foolish)",
    example: "Parting is such sweet sorrow.",
    exampleSource: "Romeo and Juliet, Act 2, Scene 2",
    category: "Logic",
    difficulty: "Scholar"
  },
  {
    id: "polysyndeton",
    name: "Polysyndeton",
    pronunciation: "pol-ee-sin-di-ton",
    definition: "The use of several conjunctions in close succession, especially where some might be omitted.",
    etymology: "Greek: poly (many) + syndeton (bound together)",
    example: "If there be cords, or knives, Poison, or fire, or suffocating streams, I'll not endure it.",
    exampleSource: "Othello, Act 3, Scene 3",
    category: "Grammar",
    difficulty: "Master"
  },
  {
    id: "synecdoche",
    name: "Synecdoche",
    pronunciation: "si-nek-duh-kee",
    definition: "A figure of speech in which a part is made to represent the whole or vice versa.",
    etymology: "Greek: synekdechesthai (to take up together)",
    example: "Friends, Romans, countrymen, lend me your ears.",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    category: "Rhetoric",
    difficulty: "Master"
  }
];

export const categories = ["All", "Rhetoric", "Grammar", "Logic", "Pathos", "Ethos"];
