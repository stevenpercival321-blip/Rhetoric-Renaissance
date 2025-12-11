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
    id: "accumulation",
    name: "Accumulation (Congeries)",
    pronunciation: "uh-kyoo-myuh-lay-shun",
    definition: "Heaping up praise or accusation to emphasize a point.",
    etymology: "Latin: accumulare (to heap up)",
    example: "A snapper-up of unconsidered trifles.",
    exampleSource: "The Winter's Tale, Act 4, Scene 3",
    category: "Rhetoric",
    difficulty: "Scholar"
  },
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
    id: "anadiplosis",
    name: "Anadiplosis",
    pronunciation: "an-uh-di-ploh-sis",
    definition: "Repetition of the last word of one clause at the beginning of the following clause.",
    etymology: "Greek: anadiploun (to double back)",
    example: "The love of wicked men converts to fear; That fear to hate, and hate turns one or both To extreme danger.",
    exampleSource: "Richard II, Act 5, Scene 1",
    category: "Rhetoric",
    difficulty: "Scholar"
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
    id: "anthimeria",
    name: "Anthimeria",
    pronunciation: "an-thuh-meer-ee-uh",
    definition: "Substitution of one part of speech for another (e.g., using a noun as a verb).",
    etymology: "Greek: anti (against) + meros (part)",
    example: "Grace me no grace, nor uncle me no uncle.",
    exampleSource: "Richard II, Act 2, Scene 3",
    category: "Grammar",
    difficulty: "Master"
  },
  {
    id: "antimetabole",
    name: "Antimetabole",
    pronunciation: "an-tee-muh-tab-uh-lee",
    definition: "Repetition of words in successive clauses in reverse grammatical order.",
    etymology: "Greek: anti (against) + metabole (turning about)",
    example: "I wasted time, and now doth time waste me.",
    exampleSource: "Richard II, Act 5, Scene 5",
    category: "Rhetoric",
    difficulty: "Scholar"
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
    id: "aporia",
    name: "Aporia",
    pronunciation: "uh-pawr-ee-uh",
    definition: "Expression of doubt (often feigned) by which a speaker appears uncertain as to what he should think, say, or do.",
    etymology: "Greek: aporos (without passage)",
    example: "Then must I speak of one that loved not wisely but too well... of one whose hand... threw a pearl away.",
    exampleSource: "Othello, Act 5, Scene 2",
    category: "Pathos",
    difficulty: "Master"
  },
  {
    id: "aposiopesis",
    name: "Aposiopesis",
    pronunciation: "ap-uh-sy-uh-pee-sis",
    definition: "A sudden breaking off in the midst of a sentence, as if from inability or unwillingness to proceed.",
    etymology: "Greek: aposiopan (to be silent)",
    example: "I will have such revenges on you both... The things I will do—What they are, yet I know not.",
    exampleSource: "King Lear, Act 2, Scene 4",
    category: "Pathos",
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
    id: "auxesis",
    name: "Auxesis",
    pronunciation: "awk-see-sis",
    definition: "Gradual increase in intensity of meaning with words arranged in ascending order of importance.",
    etymology: "Greek: auxein (to increase)",
    example: "It is a sin to swear unto a sin, But greater sin to keep a sinful oath.",
    exampleSource: "Henry VI Part 2, Act 5, Scene 1",
    category: "Rhetoric",
    difficulty: "Master"
  },
  {
    id: "brachylogia",
    name: "Brachylogia",
    pronunciation: "brak-uh-loh-jee-uh",
    definition: "Brevity of diction; omitted conjunctions between single words.",
    etymology: "Greek: brachys (short) + logos (word)",
    example: "Love, friendship, charity, are subjects all To envious and calumniating time.",
    exampleSource: "Troilus and Cressida, Act 3, Scene 3",
    category: "Grammar",
    difficulty: "Master"
  },
  {
    id: "catachresis",
    name: "Catachresis",
    pronunciation: "kat-uh-kree-sis",
    definition: "A harsh or strained metaphor; the use of a word in a context that differs from its proper application.",
    etymology: "Greek: katachresthai (to misuse)",
    example: "I will speak daggers to her, but use none.",
    exampleSource: "Hamlet, Act 3, Scene 2",
    category: "Rhetoric",
    difficulty: "Master"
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
    id: "diacope",
    name: "Diacope",
    pronunciation: "dy-ak-uh-pee",
    definition: "Repetition of a word or phrase with one or two intervening words.",
    etymology: "Greek: diakopto (to cut in two)",
    example: "Put out the light, and then put out the light.",
    exampleSource: "Othello, Act 5, Scene 2",
    category: "Rhetoric",
    difficulty: "Master"
  },
  {
    id: "enargia",
    name: "Enargia",
    pronunciation: "en-ar-jee-uh",
    definition: "Vivid description that appeals to the senses.",
    etymology: "Greek: enargeia (visible, palpable)",
    example: "The barge she sat in, like a burnish'd throne, Burn'd on the water: the poop was beaten gold...",
    exampleSource: "Antony and Cleopatra, Act 2, Scene 2",
    category: "Pathos",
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
    id: "epizeuxis",
    name: "Epizeuxis",
    pronunciation: "ep-uh-zook-sis",
    definition: "Repetition of a word or phrase for emphasis, usually with no words in between.",
    etymology: "Greek: epizeugnynai (to fasten together)",
    example: "Howl, howl, howl, howl! O, you are men of stones!",
    exampleSource: "King Lear, Act 5, Scene 3",
    category: "Pathos",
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
    id: "hypophora",
    name: "Hypophora",
    pronunciation: "hy-pof-er-uh",
    definition: "Raising a question and then immediately answering it.",
    etymology: "Greek: hypo (under) + pherein (to carry)",
    example: "What is honor? A word. What is in that word honor? What is that honor? Air.",
    exampleSource: "Henry IV Part 1, Act 5, Scene 1",
    category: "Logic",
    difficulty: "Scholar"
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
    id: "isocolon",
    name: "Isocolon",
    pronunciation: "eye-suh-koh-lon",
    definition: "A series of similarly structured elements having the same length.",
    etymology: "Greek: isos (equal) + kolon (member)",
    example: "Was ever woman in this humor wooed? Was ever woman in this humor won?",
    exampleSource: "Richard III, Act 1, Scene 2",
    category: "Rhetoric",
    difficulty: "Scholar"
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
    id: "parenthesis",
    name: "Parenthesis",
    pronunciation: "puh-ren-thuh-sis",
    definition: "Insertion of a verbal unit that interrupts the flow of the sentence.",
    etymology: "Greek: para (beside) + en (in) + tithenai (to place)",
    example: "I kiss thy hand, but not in flattery, Caesar; Desiring thee that Publius Cimber may Have an immediate freedom of repeal.",
    exampleSource: "Julius Caesar, Act 3, Scene 1",
    category: "Grammar",
    difficulty: "Apprentice"
  },
  {
    id: "parison",
    name: "Parison",
    pronunciation: "par-uh-son",
    definition: "Corresponding structure in a series of clauses (often used with Isocolon).",
    etymology: "Greek: parisos (evenly balanced)",
    example: "O, she doth teach the torches to burn bright!",
    exampleSource: "Romeo and Juliet, Act 1, Scene 5",
    category: "Rhetoric",
    difficulty: "Master"
  },
  {
    id: "periphrasis",
    name: "Periphrasis",
    pronunciation: "puh-rif-ruh-sis",
    definition: "Substitution of a descriptive word or phrase for a proper name or of a proper name for a quality associated with the name.",
    etymology: "Greek: peri (around) + phrazein (to declare)",
    example: "When that the general is not like the hive To whom the foragers shall all repair...",
    exampleSource: "Troilus and Cressida, Act 1, Scene 3",
    category: "Rhetoric",
    difficulty: "Scholar"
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
    id: "ploce",
    name: "Ploce",
    pronunciation: "ploh-see",
    definition: "Repetition of a word with a new or specified sense, or with pregnant reference to its special significance.",
    etymology: "Greek: ploke (weaving)",
    example: "Make the lip of winter / Pale as your shirt.",
    exampleSource: "The Winter's Tale, Act 4, Scene 3",
    category: "Rhetoric",
    difficulty: "Master"
  },
  {
    id: "polyptoton",
    name: "Polyptoton",
    pronunciation: "pol-ip-toh-ton",
    definition: "Repetition of words derived from the same root.",
    etymology: "Greek: poly (many) + ptotos (falling/case)",
    example: "With eager feeding food doth choke the feeder.",
    exampleSource: "Richard II, Act 2, Scene 1",
    category: "Rhetoric",
    difficulty: "Master"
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
    id: "schesis_onomaton",
    name: "Schesis Onomaton",
    pronunciation: "skee-sis on-uh-may-ton",
    definition: "A sentence constructed only of nouns and adjectives (typically omitting the verb).",
    etymology: "Greek: schesis (state) + onoma (name)",
    example: "A horse! a horse! my kingdom for a horse!",
    exampleSource: "Richard III, Act 5, Scene 4",
    category: "Grammar",
    difficulty: "Master"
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
    id: "stichomythia",
    name: "Stichomythia",
    pronunciation: "stik-uh-mith-ee-uh",
    definition: "Dialogue in which two characters speak alternate lines of verse, used as a stylistic device in ancient Greek drama.",
    etymology: "Greek: stichos (row/line) + mythos (speech)",
    example: "QUEEN: Hamlet, thou hast thy father much offended. / HAMLET: Mother, you have my father much offended.",
    exampleSource: "Hamlet, Act 3, Scene 4",
    category: "Rhetoric",
    difficulty: "Scholar"
  },
  {
    id: "symploce",
    name: "Symploce",
    pronunciation: "sim-ploh-see",
    definition: "Combination of anaphora and epistrophe: repetition of one word or phrase at the beginning and another at the end of successive clauses.",
    etymology: "Greek: symploke (interweaving)",
    example: "Most true that I must fair Fidessa love, / Most true that fair Fidessa cannot love.",
    exampleSource: "Sonnet 142 (adapted)",
    category: "Rhetoric",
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
