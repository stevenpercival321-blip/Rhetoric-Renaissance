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
    id: "apostrophe",
    name: "Apostrophe",
    pronunciation: "uh-pos-truh-fee",
    definition: "A sudden turn from the general audience to address a specific group or personified abstraction.",
    etymology: "Greek: apostrephein (to turn away)",
    example: "O, pardon me, thou bleeding piece of earth...",
    exampleSource: "Julius Caesar, Act 3, Scene 1",
    category: "Pathos",
    difficulty: "Scholar"
  },
  {
    id: "assonance",
    name: "Assonance",
    pronunciation: "as-uh-nuhns",
    definition: "Repetition of similar vowel sounds, preceded and followed by different consonants.",
    etymology: "Latin: adsonare (to respond to)",
    example: "Is crimson in thy lips and in thy cheeks...",
    exampleSource: "Romeo and Juliet, Act 5, Scene 3",
    category: "Rhetoric",
    difficulty: "Apprentice"
  },
  {
    id: "asyndeton",
    name: "Asyndeton",
    pronunciation: "uh-sin-duh-ton",
    definition: "Omission of conjunctions between coordinate phrases, clauses, or words.",
    etymology: "Greek: a (not) + syndetos (bound together)",
    example: "Are all thy conquests, glories, triumphs, spoils, Shrunk to this little measure?",
    exampleSource: "Julius Caesar, Act 3, Scene 1",
    category: "Grammar",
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
    id: "climax",
    name: "Climax (Gradatio)",
    pronunciation: "kly-maks",
    definition: "Arrangement of words, phrases, or clauses in an order of increasing importance.",
    etymology: "Greek: klimax (ladder)",
    example: "My conscience hath a thousand several tongues, And every tongue brings in a several tale, And every tale condemns me for a villain.",
    exampleSource: "Richard III, Act 5, Scene 3",
    category: "Logic",
    difficulty: "Scholar"
  },
  {
    id: "epanalepsis",
    name: "Epanalepsis",
    pronunciation: "ep-uh-nuh-lep-sis",
    definition: "Repetition at the end of a clause of the word that occurred at the beginning of the clause.",
    etymology: "Greek: epi (upon) + analepsis (taking up again)",
    example: "Blood hath bought blood, and blows have answer'd blows.",
    exampleSource: "King John, Act 2, Scene 1",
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
    id: "euphemism",
    name: "Euphemism",
    pronunciation: "yoo-fuh-miz-uhm",
    definition: "Substitution of an agreeable or at least non-offensive expression for one whose plainer meaning might be harsh or unpleasant.",
    etymology: "Greek: euphemismos (use of good words)",
    example: "I am one, sir, that comes to tell you your daughter and the Moor are now making the beast with two backs.",
    exampleSource: "Othello, Act 1, Scene 1",
    category: "Ethos",
    difficulty: "Apprentice"
  },
  {
    id: "hendiadys",
    name: "Hendiadys",
    pronunciation: "hen-dy-uh-dis",
    definition: "Use of two words connected by a conjunction, instead of subordinating one to the other, to express a single complex idea.",
    etymology: "Greek: hen dia duoin (one through two)",
    example: "It is a tale... full of sound and fury.",
    exampleSource: "Macbeth, Act 5, Scene 5",
    category: "Grammar",
    difficulty: "Master"
  },
  {
    id: "hyperbaton",
    name: "Hyperbaton",
    pronunciation: "hy-pur-buh-ton",
    definition: "Separation of words which belong together, often to emphasize the first of the separated words or to create a certain rhythm.",
    etymology: "Greek: hyperbatos (transposed)",
    example: "Some rise by sin, and some by virtue fall.",
    exampleSource: "Measure for Measure, Act 2, Scene 1",
    category: "Grammar",
    difficulty: "Master"
  },
  {
    id: "hyperbole",
    name: "Hyperbole",
    pronunciation: "hy-pur-buh-lee",
    definition: "Exaggeration for emphasis or for rhetorical effect.",
    etymology: "Greek: hyper (over) + ballein (to throw)",
    example: "Will all great Neptune's ocean wash this blood Clean from my hand?",
    exampleSource: "Macbeth, Act 2, Scene 2",
    category: "Pathos",
    difficulty: "Apprentice"
  },
  {
    id: "hysteron_proteron",
    name: "Hysteron Proteron",
    pronunciation: "his-ter-on pro-ter-on",
    definition: "Disorder of time: putting the cart before the horse.",
    etymology: "Greek: hysteron (later) + proteron (earlier)",
    example: "Th' Antoniad, the Egyptian admiral, With all their sixty, fly and turn the rudder.",
    exampleSource: "Antony and Cleopatra, Act 3, Scene 10",
    category: "Logic",
    difficulty: "Master"
  },
  {
    id: "irony",
    name: "Irony",
    pronunciation: "eye-ruh-nee",
    definition: "Expression of something which is contrary to the intended meaning; the words say one thing but mean another.",
    etymology: "Greek: eironeia (dissimulation)",
    example: "And Brutus is an honorable man.",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    category: "Rhetoric",
    difficulty: "Apprentice"
  },
  {
    id: "litotes",
    name: "Litotes",
    pronunciation: "ly-tuh-teez",
    definition: "Understatement, for intensification, by denying the contrary of the thing being affirmed.",
    etymology: "Greek: litos (plain, small)",
    example: "I am not gamesome. I do lack some part of that quick spirit that is in Antony.",
    exampleSource: "Julius Caesar, Act 1, Scene 2",
    category: "Logic",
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
    id: "metonymy",
    name: "Metonymy",
    pronunciation: "muh-ton-uh-mee",
    definition: "Substitution of some attributive or suggestive word for what is actually meant.",
    etymology: "Greek: meta (change) + onoma (name)",
    example: "Doublet and hose ought to show itself courageous to petticoat.",
    exampleSource: "As You Like It, Act 2, Scene 4",
    category: "Rhetoric",
    difficulty: "Scholar"
  },
  {
    id: "onomatopoeia",
    name: "Onomatopoeia",
    pronunciation: "on-uh-mat-uh-pee-uh",
    definition: "Use of words whose sound echoes the sense.",
    etymology: "Greek: onoma (name) + poiein (to make)",
    example: "Bow-wow. The watch-dogs bark! Bow-wow.",
    exampleSource: "The Tempest, Act 1, Scene 2",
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
    id: "paradox",
    name: "Paradox",
    pronunciation: "par-uh-doks",
    definition: "An assertion seemingly opposed to common sense, but that may yet have some truth in it.",
    etymology: "Greek: para (beyond) + doxa (opinion)",
    example: "Cowards die many times before their deaths; The valiant never taste of death but once.",
    exampleSource: "Julius Caesar, Act 2, Scene 2",
    category: "Logic",
    difficulty: "Scholar"
  },
  {
    id: "paralipsis",
    name: "Paralipsis",
    pronunciation: "par-uh-lip-sis",
    definition: "Stating and drawing attention to something in the very act of pretending to pass it over.",
    etymology: "Greek: paraleipein (to omit)",
    example: "Have patience, gentle friends, I must not read it; It is not meet you know how Caesar loved you.",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    category: "Rhetoric",
    difficulty: "Master"
  },
  {
    id: "personification",
    name: "Personification",
    pronunciation: "per-son-uh-fi-kay-shun",
    definition: "Attributing human qualities to an inanimate object.",
    etymology: "Latin: persona (mask/person) + facere (to make)",
    example: "Arise, fair sun, and kill the envious moon, Who is already sick and pale with grief.",
    exampleSource: "Romeo and Juliet, Act 2, Scene 2",
    category: "Pathos",
    difficulty: "Apprentice"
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
    id: "pun",
    name: "Pun (Paronomasia)",
    pronunciation: "pun",
    definition: "Use of similar sounding words to create a double meaning.",
    etymology: "Greek: para (beside) + onoma (name)",
    example: "Ask for me tomorrow, and you shall find me a grave man.",
    exampleSource: "Romeo and Juliet, Act 3, Scene 1",
    category: "Rhetoric",
    difficulty: "Apprentice"
  },
  {
    id: "rhetorical_question",
    name: "Rhetorical Question",
    pronunciation: "ri-tor-i-kuh l kwes-chuh n",
    definition: "Asking a question, not for the purpose of eliciting an answer but to assert or deny something obliquely.",
    etymology: "Greek: erotema (question)",
    example: "If you prick us, do we not bleed? If you tickle us, do we not laugh?",
    exampleSource: "The Merchant of Venice, Act 3, Scene 1",
    category: "Pathos",
    difficulty: "Apprentice"
  },
  {
    id: "simile",
    name: "Simile",
    pronunciation: "sim-uh-lee",
    definition: "Explicit comparison between two things using 'like' or 'as'.",
    etymology: "Latin: similis (like)",
    example: "My bounty is as boundless as the sea, My love as deep.",
    exampleSource: "Romeo and Juliet, Act 2, Scene 2",
    category: "Rhetoric",
    difficulty: "Apprentice"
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
  },
  {
    id: "zeugma",
    name: "Zeugma",
    pronunciation: "zoog-muh",
    definition: "Use of two different words in a grammatically similar way that produces different, often incongruous, meanings.",
    etymology: "Greek: zeugnynai (to yoke)",
    example: "Golden lads and girls all must, As chimney-sweepers, come to dust.",
    exampleSource: "Cymbeline, Act 4, Scene 2",
    category: "Grammar",
    difficulty: "Master"
  }
];

export const categories = ["All", "Rhetoric", "Grammar", "Logic", "Pathos", "Ethos"];
