export interface AdditionalExample {
  text: string;
  source: string;
}

export interface PrimarySource {
  author: string;
  work: string;
  year: string;
  note?: string;
}

export type ExamLevel = "GCSE Core" | "GCSE Higher" | "A-Level" | "Advanced";

export interface FigureFAQ {
  question: string;
  answer: string;
}

export interface Figure {
  id: string;
  name: string;
  alsoKnownAs?: string;
  pronunciation: string;
  definition: string;
  etymology: string;
  example: string;
  exampleSource: string;
  additionalExamples?: AdditionalExample[];
  faqs?: FigureFAQ[];
  seoTitle?: string;
  seoDescription?: string;
  category: "Grammar" | "Rhetoric" | "Logos" | "Pathos" | "Ethos";
  difficulty: "Apprentice" | "Scholar" | "Master";
  examLevel?: ExamLevel;
  primarySources?: PrimarySource[];
  modernReferences?: string[];
}

export const figures: Figure[] = [
  // A
  {
    id: "accumulation",
    name: "Accumulation (Congeries)",
    alsoKnownAs: "Heaping Up",
    seoTitle: "Accumulation: Definition, Examples & GCSE Analysis",
    seoDescription: "Accumulation is a rhetorical device that piles up related words or phrases for emphasis. See clear examples from Dickens and Shakespeare and learn how to analyse it in GCSE English.",
    pronunciation: "uh-kyoo-myuh-lay-shun",
    definition: "Heaping up praise or accusation to emphasize a point by gathering many words or phrases of similar import together. Peacham terms this 'Congeries' and notes it serveth to amplify by heaping together diverse words signifying the same thing, making the matter seem greater than it is.",
    etymology: "Latin: accumulare (to heap up)",
    example: "A snapper-up of unconsidered trifles.",
    exampleSource: "The Winter's Tale, Act 4, Scene 3",
    additionalExamples: [
      { text: "A squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner!", source: "A Christmas Carol, Stave 1 (Dickens)" },
      { text: "He's a disease that must be cut away... He's a limb that has but a disease; Mortal, to cut it off.", source: "Coriolanus, Act 3, Scene 1" },
      { text: "Age, ache, want and imprisonment... Cold, hunger, prison, age.", source: "Measure for Measure, Act 3, Scene 1" },
      { text: "Thane of Glamis, Thane of Cawdor, King hereafter!", source: "Macbeth, Act 1, Scene 3" },
      { text: "O wonderful, wonderful, and most wonderful wonderful! and yet again wonderful!", source: "As You Like It, Act 3, Scene 2" },
      { text: "There is nothing like returning to a place that remains unchanged to find the ways in which you yourself have altered.", source: "Nelson Mandela, Long Walk to Freedom (1994)" },
      { text: "With great power comes great responsibility.", source: "Uncle Ben, Spider-Man (2002)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed as 'Congeries' under figures of amplification" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ],
    faqs: [
      { question: "What is accumulation (congeries)?", answer: "Accumulation, known in classical rhetoric as congeries, is the heaping up of words, phrases, or accusations to amplify a point. Peacham described it as 'gathering together diverse words and sentences of like signification to make the matter seem greater.' Dickens's 'A squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner!' heaps eight terms of condemnation onto Scrooge, each adding another layer of moral indictment." },
      { question: "What is the difference between accumulation and a list?", answer: "Any series of items is a list; accumulation is a list deployed for amplification. The key difference is intentionality and direction: in accumulation, each item intensifies or adds to the overall effect rather than simply cataloguing separate things. Scrooge's description is not a neutral inventory of traits — each word piles more weight onto the condemnation. Accumulation lists for emotional or rhetorical force, not information." },
      { question: "How does accumulation work in A Christmas Carol?", answer: "Dickens uses accumulation as his principal technique for moral characterisation. 'A squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner!' uses seven near-synonyms for greed, each with a slightly different physical or moral emphasis. The heap of words performs the excess Scrooge embodies: his greed is so extreme it cannot be captured in one word. The accumulation is itself a kind of greed — a hoarding of condemnatory vocabulary." },
      { question: "What is the effect of accumulation on the reader?", answer: "Accumulation creates a sense of overwhelm or inevitability — the reader is buried under the weight of evidence or condemnation before they can form a counterargument. In persuasion, it feels comprehensive: the speaker has found every possible angle. In characterisation, it creates vividness. In lament or anger, it conveys emotional excess — more words than the situation would normally require, signalling that ordinary language is insufficient." },
      { question: "How do you identify accumulation in an unseen text?", answer: "Look for a series of words or phrases that seem to mean roughly the same thing but are offered together rather than as alternatives — a heap rather than a list. Ask: is the writer piling up similar items to intensify an impression rather than to distinguish between them? If removing half the list would substantially reduce the emotional effect without losing information, accumulation is at work." }
    ]
  },
  {
    id: "acyrologia",
    name: "Acyrologia (Malapropism)",
    pronunciation: "a-si-ruh-loh-jee-uh",
    definition: "An incorrect or unrefined use of words; malapropism. Peacham places this among vices of speech rather than ornaments, noting it occurreth when one useth an improper or unfit word for the proper and fit word, either through ignorance or for comic effect.",
    etymology: "Greek: a (not) + kyros (authority) + logos (word)",
    example: "Our watch, sir, have indeed comprehended two auspicious persons.",
    exampleSource: "Much Ado About Nothing, Act 3, Scene 5",
    additionalExamples: [
      { text: "O villain! thou wilt be condemned into everlasting redemption for this.", source: "Much Ado About Nothing, Act 4, Scene 2 ('redemption' for 'perdition')" },
      { text: "Thou hast most traitorously corrupted the youth of the realm in erecting a grammar school.", source: "Henry VI Part 2, Act 4, Scene 7 ('erecting' misused)" },
      { text: "A soldier is better accommodated than with a wife.", source: "Henry IV Part 2, Act 3, Scene 2 (nonsensical grammar)" },
      { text: "I could care less.", source: "Common Modern Malapropism ('couldn't care less')" },
      { text: "For all intensive purposes.", source: "Common Modern Malapropism ('intents and purposes')" },
      { text: "It's a doggy-dog world.", source: "Modern Malapropism ('dog-eat-dog world')" },
      { text: "That's a moo point. It's like a cow's opinion—it doesn't matter.", source: "Joey Tribbiani, Friends (1999)" },
      { text: "I am suffering from severe hunger... I mean, I am famished.", source: "Michael Scott, The Office (2005)" }
    ],
    category: "Grammar",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Discussed among vices of speech" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is acyrologia?", answer: "Acyrologia (also called malapropism) is the comic or ignorant use of an incorrect word that sounds similar to the intended word. Peacham listed it among the vices of speech. Dogberry in Much Ado About Nothing is its great Shakespearean exemplar: 'Our watch have comprehended two auspicious persons' — he means 'apprehended' and 'suspicious', but his verbal blunders expose his pretension and ignorance." },
      { question: "What is the difference between acyrologia and malapropism?", answer: "They are the same figure with different names from different traditions. Acyrologia is the classical rhetorical term, from the Greek for 'improper use of words'. Malapropism is the modern term, derived from Mrs Malaprop, a character in Sheridan's The Rivals (1775) whose chronic word misuse gave the figure its popular name. In academic writing, acyrologia signals awareness of the rhetorical tradition; in everyday use, malapropism is more widely recognised." },
      { question: "What are the most famous examples of acyrologia in Shakespeare?", answer: "Dogberry in Much Ado About Nothing is the richest source: 'comprehended two auspicious persons' (for apprehended two suspicious persons), 'thou wilt be condemned into everlasting redemption' (for perdition), 'comparisons are odorous' (for odious). These blunders are not just comic — they characterise Dogberry as a pompous, semi-literate watchman who uses grand words to compensate for his lack of education." },
      { question: "Can acyrologia be used deliberately for effect?", answer: "Yes — it is regularly deployed for characterisation, comedy, and social satire. Dickens, Shakespeare, and Sheridan all use deliberate malapropisms to reveal character: a person who misuses elevated vocabulary signals social pretension and limited education simultaneously. The comic force comes from the gap between the word the character thinks they are using and the word they are actually using — a gap the audience sees but the character does not." },
      { question: "How do you analyse acyrologia in GCSE English?", answer: "Identify the incorrect word and the word the speaker intended, then explain what the substitution reveals. The wrong word is never neutral — 'comprehended' (to understand) for 'apprehended' (to arrest) reveals Dogberry's confusion of intellectual and legal authority. Ask: what does this person think words mean, and what does their misuse reveal about their education, social aspiration, or understanding of the situation?" }
    ]
  },
  {
    id: "adynaton",
    name: "Adynaton",
    alsoKnownAs: "Impossible Exaggeration",
    pronunciation: "a-din-uh-ton",
    definition: "A declaration of impossibility, usually in terms of exaggerated hyperbole. This figure is related to Peacham's treatment of Hyperbole, being an extreme form thereof wherein the speaker declareth something utterly impossible to emphasize the point most forcefully.",
    etymology: "Greek: adynatos (impossible)",
    example: "I had rather be a toad, / And live upon the vapour of a dungeon...",
    exampleSource: "Othello, Act 3, Scene 3",
    additionalExamples: [
      { text: "Will all great Neptune's ocean wash this blood clean from my hand? No, this my hand will rather the multitudinous seas incarnadine.", source: "Macbeth, Act 2, Scene 2" },
      { text: "It is easier for a camel to go through the eye of a needle, than for a rich man to enter into the kingdom of God.", source: "Matthew 19:24 (KJV)" },
      { text: "I will sooner have a beard grow in the palm of my hand than he shall get one on his cheek.", source: "Henry IV Part 2, Act 1, Scene 2" },
      { text: "When the sky falls, we shall catch larks.", source: "Erasmus, Adagia (proverb of impossibility)" },
      { text: "When pigs fly!", source: "Common Modern Expression (20th century)" },
      { text: "Never tell me the odds!", source: "Han Solo, Star Wars: The Empire Strikes Back (1980)" },
      { text: "I'll be back before you can say 'antidisestablishmentarianism.'", source: "Common Hyperbolic Promise (Modern Usage)" },
      { text: "It would be easier to herd cats than to get this team organized.", source: "EDS Super Bowl Commercial (2000)" },
      { text: "I will love you until the stars go cold and the heavens fall.", source: "Modern Romantic Hyperbole (Common Usage)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to Hyperbole as extreme exaggeration" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Curtius, Ernst Robert. European Literature and the Latin Middle Ages (1953)"
    ]
  },
  {
    id: "aetiologia",
    name: "Aetiologia",
    alsoKnownAs: "Giving Reasons",
    pronunciation: "ee-tee-uh-loh-jee-uh",
    definition: "Assigning a cause or reason for a statement or action. Peacham notes this figure is used when we render a reason of that which we have said, and thereby confirm and strengthen our speech, making it more credible and persuasive.",
    etymology: "Greek: aitia (cause) + logos (description)",
    example: "I love thee not, therefore pursue me not.",
    exampleSource: "A Midsummer Night's Dream, Act 2, Scene 1",
    additionalExamples: [
      { text: "What's in a name? That which we call a rose by any other name would smell as sweet.", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "For this reason I bow my knees unto the Father of our Lord Jesus Christ.", source: "Ephesians 3:14 (KJV)" },
      { text: "Caesar wept; Ambition should be made of sterner stuff: Yet Brutus says he was ambitious.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "Since there's no help, come let us kiss and part.", source: "Michael Drayton, Idea" },
      { text: "I have a dream today... because we refuse to believe that the bank of justice is bankrupt.", source: "Martin Luther King Jr., I Have a Dream Speech (1963)" },
      { text: "Ask not what your country can do for you—ask what you can do for your country.", source: "John F. Kennedy, Inaugural Address (1961)" },
      { text: "Because I'm Batman.", source: "Batman, Various DC Films (1989-present)" },
      { text: "With great power comes great responsibility.", source: "Uncle Ben, Spider-Man (2002)" },
      { text: "I did it because I liked it. I was good at it. And I was really... I was alive.", source: "Walter White, Breaking Bad (2013)" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of reason and confirmation" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is aetiologia?", answer: "Aetiologia (from Greek: aitia, cause + logos, description) is the figure of assigning a cause or reason for a statement or action. Peacham noted it 'is used when we render a reason of that which we have said, and thereby confirm and strengthen our speech.' When a speaker gives a reason — 'I love thee not, therefore pursue me not' (A Midsummer Night's Dream) — they are using aetiologia to make their position more credible and persuasive." },
      { question: "How is aetiologia different from simply giving reasons?", answer: "Any argument involves giving reasons, but aetiologia is a specific rhetorical figure — a deliberate and often brief coupling of a statement with its cause. The key is that the reason is presented as self-evidently sufficient, not as one of several factors to be weighed. 'With great power comes great responsibility' is aetiologia: the cause (power) is offered as the immediate and sufficient reason for the claim (responsibility). The brevity creates authority." },
      { question: "How is aetiologia used in persuasion and argument?", answer: "Aetiologia strengthens an argument by giving it a causal foundation — the claim is not asserted baldly but grounded in something prior. 'Because I'm Batman' (popular cultural shorthand) parodies aetiologia: the reason offered is tautological. Effective aetiologia offers a reason the audience will find compelling: MLK's 'because we refuse to believe that the bank of justice is bankrupt' grounds his demands in a moral premise." },
      { question: "What is a famous literary example of aetiologia?", answer: "'What's in a name? That which we call a rose by any other name would smell as sweet' (Romeo and Juliet) is aetiologia: the claim (names are arbitrary) is supported by a reason (the rose's smell is independent of its name). The figure makes Juliet's argument feel logical rather than merely sentimental. She is not just expressing love; she is demonstrating a philosophical position through a causal chain." },
      { question: "How do you analyse aetiologia in A-Level English?", answer: "Identify the claim and its stated cause, then ask whether the cause actually supports the claim. Aetiologia can be logically sound or rhetorically impressive but logically weak. When analysing, consider: does the reason offered genuinely explain the claim, or does it only appear to? Does the brevity of the causal link create false certainty? Strong aetiologia reveals genuine understanding; weak aetiologia can expose a writer's or character's assumptions." }
    ]
  },
  {
    id: "aenigma",
    name: "Ænigma",
    alsoKnownAs: "Enigma, Riddle",
    pronunciation: "ee-nig-muh",
    definition: "A kind of allegory differing only in obscurity; a sentence or form of speech so dark that the sense may hardly be gathered. Peacham notes it is more fitting for poets than orators, being opposed to perspicuity, yet when wittily invented and aptly applied, it delighteth apt capacities who can uncover the veiled meaning.",
    etymology: "Greek: ainigma (riddle), from ainos (fable, tale)",
    example: "Fair is foul, and foul is fair.",
    exampleSource: "Macbeth, Act 1, Scene 1",
    additionalExamples: [
      { text: "All that glisters is not gold; Often have you heard that told.", source: "The Merchant of Venice, Act 2, Scene 7" },
      { text: "What beast was it, then, that made you break this enterprise to me?", source: "Macbeth, Act 1, Scene 7" },
      { text: "I consume my mother that bare me, I eat up my nurse that fed me, then I die leaving them all blind that saw me.", source: "Peacham, Garden of Eloquence (1593) - riddle of the candle" },
      { text: "When shall we three meet again? In thunder, lightning, or in rain?", source: "Macbeth, Act 1, Scene 1" },
      { text: "What has roots as nobody sees, is taller than trees... yet it never grows?", source: "J.R.R. Tolkien, The Hobbit (1937) - Gollum's riddle of the mountain" },
      { text: "Thirty white horses on a red hill, first they champ, then they stamp, then they stand still.", source: "J.R.R. Tolkien, The Hobbit (1937) - Bilbo's riddle of teeth" },
      { text: "I am become death, the destroyer of worlds.", source: "Robert Oppenheimer quoting Bhagavad Gita (1945)" },
      { text: "The answer, my friend, is blowin' in the wind.", source: "Bob Dylan, Blowin' in the Wind (1963)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among Tropes as a species of Allegory" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "alliteration",
    name: "Alliteration",
    pronunciation: "uh-lit-uh-ray-shun",
    definition: "The repetition of the same initial consonant sound in successive words. Peacham lists this among figures of sound, calling it Paroemion, and notes it serveth to give ornament and a pleasing cadence to speech.",
    etymology: "Latin: ad (to) + litera (letter)",
    example: "From forth the fatal loins of these two foes...",
    exampleSource: "Romeo and Juliet, Prologue",
    additionalExamples: [
      { text: "Full fathom five thy father lies.", source: "The Tempest, Act 1, Scene 2" },
      { text: "The fair breeze blew, the white foam flew, The furrow followed free.", source: "Coleridge, The Rime of the Ancient Mariner" },
      { text: "In a somer seson, whan softe was the sonne.", source: "Langland, Piers Plowman" },
      { text: "Behemoth, biggest born of earth.", source: "Milton, Paradise Lost" },
      { text: "Peter Piper picked a peck of pickled peppers.", source: "Traditional Tongue Twister (Popular Culture)" },
      { text: "Pay peanuts, get monkeys.", source: "Business Proverb (1960s)" },
      { text: "Krispy Kreme: Krazy for Kreme.", source: "Krispy Kreme Advertising (Modern Usage)" },
      { text: "Best Buy: Big Brands, Better Prices.", source: "Best Buy Advertising (Modern Usage)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed under Figures of Words as 'Paroemion'" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "allegory",
    name: "Allegory",
    pronunciation: "al-uh-gawr-ee",
    definition: "An extended metaphor in which characters and actions stand for abstract concepts. Peacham notes this figure is the continued use of Metaphor, whereby dark and hidden meanings may be conveyed under a fair and pleasant tale.",
    etymology: "Greek: allegoria (speaking otherwise)",
    example: "This royal throne of kings... This nurse, this teeming womb of royal kings...",
    exampleSource: "Richard II, Act 2, Scene 1 (The State as Mother/Garden)",
    additionalExamples: [
      { text: "All the world's a stage, And all the men and women merely players.", source: "As You Like It, Act 2, Scene 7" },
      { text: "The Faerie Queene represents virtues through its characters: Una as Truth, Duessa as Falsehood.", source: "Spenser, The Faerie Queene" },
      { text: "Then Christian began to run... toward the Wicket Gate.", source: "Bunyan, The Pilgrim's Progress" },
      { text: "So spake the Son, and into terror changed His countenance.", source: "Milton, Paradise Lost" },
      { text: "The Matrix depicts reality as a simulation, representing humanity's enslavement to technology and illusion.", source: "The Matrix, Wachowskis (1999)" },
      { text: "Animal Farm uses farm animals to represent the corruption of Soviet communism.", source: "George Orwell, Animal Farm (1945, influential 1950s-present)" },
      { text: "All animals are equal, but some animals are more equal than others.", source: "George Orwell, Animal Farm (1945)" },
      { text: "In WALL-E, the abandoned Earth represents environmental neglect while the spaceship represents humanity's detachment.", source: "Pixar, WALL-E (2008)" },
      { text: "The Dark Knight's Joker represents chaos and anarchy challenging order and societal rules.", source: "Christopher Nolan, The Dark Knight (2008)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed as 'Aligoria' under Tropes of Sentences" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Fletcher, Angus. Allegory: The Theory of a Symbolic Mode (1964)",
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "amphibologia",
    name: "Amphibologia",
    alsoKnownAs: "Ambiguity",
    pronunciation: "am-fi-buh-loh-jee-uh",
    definition: "Ambiguity arising from grammatical construction, wherein the sense may be taken two ways. Peacham warns against this vice in earnest speech, but notes it may be employed purposefully by oracles and prophets to speak in doubtful terms.",
    etymology: "Greek: amphibolos (ambiguous)",
    example: "The Duke yet lives that Henry shall depose.",
    exampleSource: "Henry VI Part 2, Act 1, Scene 4",
    additionalExamples: [
      { text: "None but himself can be his parallel.", source: "Lewis Theobald, The Double Falsehood" },
      { text: "I saw her laid low in her kindred's vault.", source: "Romeo and Juliet, Act 5, Scene 3" },
      { text: "They went and told it unto the residue: neither believed they them.", source: "Mark 16:13 (KJV)" },
      { text: "The boy stood on the burning deck... whence all but he had fled.", source: "Felicia Hemans, Casabianca" },
      { text: "Flying planes can be dangerous.", source: "Classical Example (Are planes flying, or is someone flying them?)" },
      { text: "The chicken is ready to eat.", source: "Classical Example (Will the chicken eat, or be eaten?)" },
      { text: "I saw the man with the telescope.", source: "Classical Example (Who has the telescope?)" },
      { text: "Time flies like an arrow; fruit flies like a banana.", source: "Groucho Marx (attributed, 1960s)" },
      { text: "We saw her duck.", source: "Linguistics Example (Did she crouch, or did we see her pet duck?)" },
      { text: "Visiting relatives can be boring.", source: "Linguistics Example (Are relatives boring to visit, or are visiting relatives boring people?)" },
      { text: "I shot an elephant in my pajamas.", source: "Groucho Marx, Animal Crackers (1930, popularized in linguistics 1950s)" },
      { text: "The professor said on Monday he would give an exam.", source: "Academic Linguistics Example (When is the exam?)" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among vices of ambiguity" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "amplification",
    name: "Amplification",
    pronunciation: "am-pluh-fi-kay-shun",
    definition: "Expanding an idea or statement to increase its rhetorical effect, making ideas more impressive or emotionally powerful through elaboration. Peacham calls amplification 'the very soul of eloquence,' noting it serveth to make that which is small seem great, and that which is mean seem magnificent, moving the hearer to wonder and admiration.",
    etymology: "Latin: amplificare (to enlarge)",
    example: "Tears, idle tears, I know not what they mean, tears from the depth of some divine despair.",
    exampleSource: "The Princess, Alfred, Lord Tennyson (1847)",
    additionalExamples: [
      { text: "Age cannot wither her, nor custom stale Her infinite variety.", source: "Antony and Cleopatra, Act 2, Scene 2" },
      { text: "What a piece of work is a man! How noble in reason, how infinite in faculty!", source: "Hamlet, Act 2, Scene 2" },
      { text: "The quality of mercy is not strained; It droppeth as the gentle rain from heaven.", source: "The Merchant of Venice, Act 4, Scene 1" },
      { text: "Of Man's first disobedience, and the fruit Of that forbidden tree.", source: "Milton, Paradise Lost" },
      { text: "I have a dream that one day this nation will rise up and live out the true meaning of its creed.", source: "Martin Luther King Jr., I Have a Dream Speech (1963)" },
      { text: "That's one small step for man, one giant leap for mankind.", source: "Neil Armstrong, Moon Landing (1969)" },
      { text: "In the beginning, the Universe was created. This has made a lot of people very angry and been widely regarded as a bad move.", source: "Douglas Adams, The Restaurant at the End of the Universe (1980)" },
      { text: "Life is like a box of chocolates. You never know what you're gonna get.", source: "Forrest Gump, Forrest Gump (1994)" },
      { text: "The reports of my death are greatly exaggerated.", source: "Mark Twain (1897)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Central to Peacham's treatment of eloquence" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "anacoenosis",
    name: "Anacoenosis",
    alsoKnownAs: "Consulting the Audience",
    pronunciation: "an-uh-see-noh-sis",
    definition: "Asking the opinion of the audience or judges, often implying a common interest. Peacham describes this as a form of communication whereby the orator taketh counsel with his hearers, or seemeth to ask their opinion, thereby making them partners in his deliberation and winning their favour.",
    etymology: "Greek: ana (up/back) + koinos (common)",
    example: "Had you rather Caesar were living and die all slaves, than that Caesar were dead, to live all freemen?",
    exampleSource: "Julius Caesar, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "You that look pale and tremble at this chance, That are but mutes or audience to this act.", source: "Hamlet, Act 5, Scene 2" },
      { text: "Judge, O you gods, how dearly Caesar loved him!", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "What think you of this fool's bolt, I pray you?", source: "Cicero, De Oratore" },
      { text: "Who is here so vile that will not love his country?", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "Are you not entertained? Is this not why you are here?", source: "Maximus, Gladiator (2000)" },
      { text: "Can we all get along?", source: "Rodney King, Los Angeles (1992)" },
      { text: "What would you do if you knew you could not fail?", source: "Robert H. Schuller (1980s motivational speaking)" },
      { text: "Do you want to build a snowman?", source: "Anna, Frozen (2013)" },
      { text: "Would you like to know more?", source: "Federal Network, Starship Troopers (1997)" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of communication" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "anadiplosis",
    name: "Anadiplosis",
    alsoKnownAs: "Word Chain",
    pronunciation: "an-uh-di-ploh-sis",
    definition: "Repetition of the last word of one clause at the beginning of the next, creating a chain of connected thought. Peacham places this among the figures of repetition, noting how it binds clauses together in a manner most pleasing to the ear and compelling to reason.",
    etymology: "Greek: anadiploun (to double back)",
    example: "The love of wicked men converts to fear; That fear to hate, and hate turns one or both To extreme danger.",
    exampleSource: "Richard II, Act 5, Scene 1",
    additionalExamples: [
      { text: "Labour begetteth appetite, appetite drives to labour.", source: "Cicero, Tusculan Disputations" },
      { text: "Fear leads to anger, anger leads to hate, hate leads to suffering.", source: "Yoda, Star Wars: The Phantom Menace (1999)" },
      { text: "For your brother and my sister no sooner met but they looked, no sooner looked but they loved, no sooner loved but they sighed.", source: "As You Like It, Act 5, Scene 2" },
      { text: "In the beginning was the Word, and the Word was with God, and God was...", source: "John 1:1 (KJV)" },
      { text: "The only thing we have to fear is fear itself.", source: "Franklin D. Roosevelt, Inaugural Address (1933, influential through present)" },
      { text: "My conscience hath a thousand several tongues, and every tongue brings in a several tale, and every tale condemns me for a villain.", source: "Richard III, Act 5, Scene 3" },
      { text: "Information is not knowledge. Knowledge is not wisdom. Wisdom is not truth.", source: "Frank Zappa, Packard Goose (1979)" },
      { text: "We know what we are, but know not what we may be.", source: "Shakespeare, Hamlet, Act 4, Scene 5" },
      { text: "Suffering breeds character; character breeds faith; faith will not disappoint.", source: "Jesse Jackson, Democratic National Convention (1988)" },
      { text: "Tonight, we are a country awakened to danger and called to defend freedom. And defend freedom we will.", source: "George W. Bush, Address to Congress (2001)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under Figures of Repetition" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ],
    faqs: [
      { question: "What is anadiplosis?", answer: "Anadiplosis (from Greek: doubling back) is the repetition of the last word of one clause at the beginning of the next, creating a chain of connected thought. Peacham placed it among the figures of repetition, noting how it 'bindeth clauses together in a manner most pleasing to the ear.' 'Fear leads to anger, anger leads to hate, hate leads to suffering' (Yoda) chains each clause to the next through its repeated word." },
      { question: "What is the difference between anadiplosis and anaphora?", answer: "Anaphora repeats a word or phrase at the beginning of successive clauses: 'We shall fight on the beaches, we shall fight on the landing grounds...' Anadiplosis carries the final word of one clause into the opening of the next, creating a chain: 'In the beginning was the Word, and the Word was with God.' Anaphora creates rhythm through parallel openings; anadiplosis creates a logical or causal chain, each clause growing from the last." },
      { question: "What is the most famous example of anadiplosis in Shakespeare?", answer: "'The love of wicked men converts to fear; That fear to hate, and hate turns one or both To extreme danger' (Richard II, Act 5) is Shakespeare's clearest example. The chain — love → fear → hate → danger — enacts the logical progression of corruption, each step following inevitably from the last. The figure performs the argument: each clause is the necessary consequence of the one before." },
      { question: "Why does anadiplosis feel so persuasive?", answer: "The chain structure creates an impression of logical inevitability. Each clause seems to grow naturally from the one before it, making the progression feel not just probable but necessary. Yoda's 'Fear leads to anger, anger leads to hate, hate leads to suffering' uses anadiplosis to make the descent to the dark side feel like a law of nature. The figure makes causation feel automatic — a rhetorical sleight of hand that can obscure weak arguments." },
      { question: "How do you analyse anadiplosis for A-Level?", answer: "Identify the repeated word and trace what changes about it in each instance. In Richard II, 'fear' in the final position of the first clause is passive — something that happens to wicked men. In the opening of the second clause, 'that fear' is now the active subject that causes hate. The anadiplosis performs the transformation of victim into agent, showing how corruption makes people active instruments of further harm." }
    ]
  },
  {
    id: "anamnesis",
    name: "Anamnesis",
    alsoKnownAs: "Recollection",
    pronunciation: "an-am-nee-sis",
    definition: "Calling to memory past matters; citing a past author or event. Peacham lists this among figures of exclamation, noting it serveth when the orator calleth to remembrance matters past, whether his own or those of others, to stir the affections of his hearers.",
    etymology: "Greek: ana (back) + mimneskein (to remind)",
    example: "Remember March, the ides of March remember: Did not great Julius bleed for justice' sake?",
    exampleSource: "Julius Caesar, Act 4, Scene 3",
    additionalExamples: [
      { text: "Remember the days of old, consider the years of many generations.", source: "Deuteronomy 32:7 (KJV)" },
      { text: "Can you remember any of the chief heads of his offenses?", source: "Much Ado About Nothing, Act 4, Scene 1" },
      { text: "I do remember an apothecary... in tatter'd weeds, with overwhelming brows.", source: "Romeo and Juliet, Act 5, Scene 1" },
      { text: "This is the very coinage of your brain: This bodiless creation ecstasy Is very cunning in.", source: "Hamlet, Act 3, Scene 4" },
      { text: "Five score years ago, a great American, in whose symbolic shadow we stand today, signed the Emancipation Proclamation.", source: "Martin Luther King Jr., I Have a Dream Speech (1963)" },
      { text: "Remember the Titans. Remember the feeling of brotherhood.", source: "Coach Boone, Remember the Titans (2000)" },
      { text: "Long ago in a galaxy far, far away...", source: "Star Wars Opening Crawl (1977)" },
      { text: "I remember everything. I remember every moment. I remember you.", source: "The Doctor, Doctor Who (2010)" },
      { text: "Those who cannot remember the past are condemned to repeat it.", source: "George Santayana (quoted in modern political discourse)" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of exclamation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "anaphora",
    name: "Anaphora (Epanaphora)",
    alsoKnownAs: "Repetition at the Start",
    pronunciation: "uh-naf-er-uh",
    definition: "Repetition of a word or phrase at the beginning of successive clauses. Peacham places this among the most powerful figures of repetition, noting it serveth both to beautify speech and to strike the hearer with a forceful impression. Also called Epanaphora.",
    etymology: "Greek: ana (back) + pherein (to bear)",
    example: "This royal throne of kings, this sceptered isle, This earth of majesty, this seat of Mars...",
    exampleSource: "Richard II, Act 2, Scene 1",
    additionalExamples: [
      { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", source: "Henry Stanley Haskins, Meditations in Wall Street" },
      { text: "Mad world! Mad kings! Mad composition!", source: "King John, Act 2, Scene 1" },
      { text: "We shall fight on the beaches, we shall fight on the landing grounds, we shall fight in the fields.", source: "Winston Churchill, 1940" },
      { text: "I have a dream that one day... I have a dream that my four little children...", source: "Martin Luther King Jr., 1963" },
      { text: "Blessed are the poor in spirit... Blessed are they that mourn... Blessed are the meek.", source: "Matthew 5:3-5 (KJV)" },
      { text: "Yes we can. Yes we can. Yes we can.", source: "Barack Obama, 2008" },
      { text: "It is a far, far better thing that I do, than I have ever done; it is a far, far better rest that I go to, than I have ever known.", source: "A Tale of Two Cities, Charles Dickens" },
      { text: "I will honour Christmas in my heart, and try to keep it all the year. I will live in the Past, the Present, and the Future.", source: "A Christmas Carol, Stave 4" },
      { text: "In every cry of every Man, In every Infant's cry of fear, In every voice, in every ban", source: "Blake, London" },
      { text: "I am the master of my fate, I am the captain of my soul.", source: "W.E. Henley, Invictus (1875)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed under Figures of Words" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "anastrophe",
    name: "Anastrophe",
    alsoKnownAs: "Word Order Inversion",
    pronunciation: "uh-nas-truh-fee",
    definition: "Inversion of the natural or usual word order. Peacham treats this as a figure whereby words are set contrary to the common order of speech, noting it may add gravity or emphasis but warning against excess lest it obscure the sense.",
    etymology: "Greek: anastrephein (to turn back)",
    example: "Plots have I laid, inductions dangerous...",
    exampleSource: "Richard III, Act 1, Scene 1",
    additionalExamples: [
      { text: "Deep night, dark night, the silent of the night.", source: "The Merry Wives of Windsor, Act 5, Scene 1" },
      { text: "Him the Almighty Power Hurled headlong flaming from the ethereal sky.", source: "Milton, Paradise Lost" },
      { text: "Strong reasons make strong actions.", source: "King John, Act 3, Scene 4" },
      { text: "This day is called the feast of Crispian.", source: "Henry V, Act 4, Scene 3" },
      { text: "Powerful you have become, the dark side I sense in you.", source: "Yoda, Star Wars: Revenge of the Sith (2005)" },
      { text: "Strong with the Force, you are.", source: "Yoda, Star Wars: The Empire Strikes Back (1980)" },
      { text: "Patient you must be, young Padawan.", source: "Yoda, Star Wars: The Clone Wars (2008)" },
      { text: "Begun, the Clone War has.", source: "Yoda, Star Wars: Attack of the Clones (2002)" },
      { text: "Much to learn, you still have.", source: "Yoda, Star Wars: Attack of the Clones (2002)" }
    ],
    category: "Grammar",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of grammatical variation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "antanaclasis",
    name: "Antanaclasis",
    alsoKnownAs: "Double Meaning Pun",
    pronunciation: "an-tuh-nak-luh-sis",
    definition: "Repetition of a word in two different senses. Peacham places this among figures of separation, noting it is a witty form of repetition wherein the same word is used first in one signification and then in another, creating a pleasing double meaning.",
    etymology: "Greek: anti (against) + anaklasis (reflection)",
    example: "Put out the light, and then put out the light.",
    exampleSource: "Othello, Act 5, Scene 2",
    additionalExamples: [
      { text: "Whoever hath her wish, thou hast thy Will, And Will to boot, and Will in overplus.", source: "Sonnet 135 ('Will' as desire and as the poet's name)" },
      { text: "We must all hang together, or most assuredly we shall all hang separately.", source: "Benjamin Franklin ('hang' as unite and as be executed)" },
      { text: "Your argument is sound, nothing but sound.", source: "Benjamin Franklin ('sound' as valid and as mere noise)" },
      { text: "If you're not fired with enthusiasm, you will be fired with enthusiasm.", source: "Vince Lombardi (attributed, 1960s)" },
      { text: "Time flies like an arrow; fruit flies like a banana.", source: "Groucho Marx (attributed, 1960s)" },
      { text: "I used to be Snow White, but I drifted.", source: "Mae West (1950s)" },
      { text: "A good pun is its own reword.", source: "Modern wordplay (popularized 1980s)" },
      { text: "Denial ain't just a river in Egypt.", source: "Stuart Smalley, Saturday Night Live (1991)" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under Figures of Separation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ],
    faqs: [
      { question: "What is antanaclasis?", answer: "Antanaclasis is the repetition of a word in two different senses — the same word used first in one meaning, then in another. Peacham placed it among figures of separation, noting it as 'a witty form of repetition wherein the same word is used first in one signification and then in another.' 'Put out the light, and then put out the light' (Othello) is the classic example: first a literal candle, then Desdemona's life." },
      { question: "How is antanaclasis different from ploce?", answer: "Both involve repeating a word with a shift in meaning, and the two figures are closely related. Antanaclasis specifically involves a pun or wordplay — the two meanings are genuinely different (and often opposite or contrasting). Ploce involves a shift in degree or application rather than a fundamental change in meaning. In practice, the distinction is fine: 'Put out the light, and then put out the light' is analysed as both by different critics." },
      { question: "What are famous examples of antanaclasis outside Shakespeare?", answer: "'We must all hang together, or most assuredly we shall all hang separately' (Benjamin Franklin) plays on 'hang' as to unite and as to be executed. 'Your argument is sound, nothing but sound' plays on 'sound' as valid/solid and as mere noise. 'If you're not fired with enthusiasm, you will be fired with enthusiasm' (attributed to Vince Lombardi) plays on 'fired' as ignited and as dismissed from employment." },
      { question: "How do you identify antanaclasis in a text?", answer: "Look for a word that appears twice in close succession, and ask whether the two uses mean the same thing. If the second use carries a distinctly different meaning — particularly if the difference is ironic, comic, or reveals a paradox — it is antanaclasis. The key test: could the reader be briefly misled into reading the second instance as having the first meaning? That potential misreading is where the figure's energy comes from." },
      { question: "How do you write about antanaclasis in an essay?", answer: "Identify the two meanings of the repeated word and explain the effect of the shift. In 'Put out the light, and then put out the light', the gap between extinguishing a candle (reversible) and extinguishing a life (irreversible) is Othello's tragic recognition. The second meaning extends and darkens the first. Explain why the writer chose to use the same word for both meanings rather than distinguishing them — the sameness is part of the point." }
    ]
  },
  {
    id: "antapodosis",
    name: "Antapodosis",
    alsoKnownAs: "Extended Comparison",
    pronunciation: "an-tuh-pod-uh-sis",
    definition: "A simile in which the objects compared correspond in several points. Peacham relates this to the broader art of comparison, noting that a well-crafted simile should answer in all its parts, making the correspondence complete and the comparison illuminating.",
    etymology: "Greek: antapodosis (giving back in return)",
    example: "As flies to wanton boys are we to the gods; they kill us for their sport.",
    exampleSource: "King Lear, Act 4, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "As flies to wanton boys are we to the gods; They kill us for their sport.", source: "King Lear, Act 4, Scene 1" },
      { text: "As the hart panteth after the water brooks, so panteth my soul after thee, O God.", source: "Psalm 42:1 (KJV)" },
      { text: "Like as the waves make towards the pebbled shore, So do our minutes hasten to their end.", source: "Sonnet 60" },
      { text: "As the heaven is high above the earth, so great is his mercy toward them that fear him.", source: "Psalm 103:11 (KJV)" },
      { text: "As iron sharpens iron, so one person sharpens another.", source: "Proverbs 27:17 (modern translations, widely quoted)" },
      { text: "As a dog returns to its vomit, so a fool repeats his folly.", source: "Proverbs 26:11 (referenced in modern discourse)" },
      { text: "Like a bridge over troubled water, I will lay me down.", source: "Simon & Garfunkel, Bridge Over Troubled Water (1970)" },
      { text: "Life is like a box of chocolates; you never know what you're gonna get.", source: "Forrest Gump, Forrest Gump (1994)" },
      { text: "As the caterpillar transforms into a butterfly, so must we embrace change to grow.", source: "Modern motivational speaking (1990s-present)" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to Similitudo" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is antapodosis?", answer: "Antapodosis is an extended simile in which multiple points of comparison are developed — the comparison 'answers' across several corresponding elements. Peacham related it to the broader art of similitudo, noting that a well-crafted comparison 'should answer in all its parts.' 'As flies to wanton boys are we to the gods; they kill us for their sport' (King Lear) is a complete antapodosis: flies:boys maps onto humans:gods, casual cruelty maps onto indifferent fate." },
      { question: "How is antapodosis different from a simple simile?", answer: "A simple simile makes a single comparison: 'My love is like a red, red rose.' Antapodosis develops the comparison across multiple parallel points — the correspondence is worked out in detail. 'Like as the waves make towards the pebbled shore, So do our minutes hasten to their end' (Sonnet 60) maps waves to minutes, shore to death, the advancing motion to time's relentlessness. The fuller the correspondence, the more compelling the argument." },
      { question: "What is the most famous antapodosis in Shakespeare?", answer: "'As flies to wanton boys are we to the gods; they kill us for their sport' (King Lear, Act 4, Scene 1) is perhaps the bleakest. The comparison works on several levels: flies are helpless before boys as humans are helpless before the gods; wanton boys kill carelessly and for amusement as the gods dispose of human life casually and without purpose. The figure makes a philosophical claim by making two worlds correspond exactly." },
      { question: "How does antapodosis work as a persuasive technique?", answer: "By developing a comparison at length, the speaker gives the audience time to verify it. The more points of correspondence hold up, the more compelling the conclusion feels. Psalm 42's 'As the hart panteth after the water brooks, so panteth my soul after thee, O God' works because the physical urgency of a thirsty deer is a sensation everyone understands — the correspondence makes the spiritual longing legible through the physical experience." },
      { question: "How do you identify antapodosis in a text?", answer: "Look for similes that are developed beyond a single point of comparison — where 'as X, so Y' is followed by multiple ways in which X and Y correspond. Ask: does the comparison answer across several elements, or does it make just one point? The more elaborate the correspondence, the more likely it is antapodosis rather than simple simile." }
    ]
  },
  {
    id: "anthimeria",
    name: "Anthimeria",
    alsoKnownAs: "Grammar Switching",
    pronunciation: "an-thuh-meer-ee-uh",
    definition: "Substitution of one part of speech for another (e.g., using a noun as a verb). Peacham treats this under figures of grammatical change, noting Shakespeare was particularly fond of this device, making nouns serve as verbs and adjectives as substantives to enliven his expression.",
    etymology: "Greek: anti (against) + meros (part)",
    example: "Grace me no grace, nor uncle me no uncle.",
    exampleSource: "Richard II, Act 2, Scene 3",
    additionalExamples: [
      { text: "I'll unhair thy head.", source: "Antony and Cleopatra, Act 2, Scene 5" },
      { text: "Lord Angelo dukes it well in his absence.", source: "Measure for Measure, Act 3, Scene 2" },
      { text: "Grace me no grace, nor uncle me no uncle.", source: "Richard II, Act 2, Scene 3" },
      { text: "Season your admiration for awhile.", source: "Hamlet, Act 1, Scene 2" },
      { text: "I'll friend you on Facebook.", source: "Modern social media usage (2000s-present)" },
      { text: "Just Google it.", source: "Modern technology usage (2000s-present)" },
      { text: "Don't guilt me into this.", source: "Modern conversational English (1970s-present)" },
      { text: "He bodied that performance.", source: "Modern slang usage (2010s-present)" },
      { text: "Netflix and chill.", source: "Modern internet slang (2015)" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of grammatical change" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "anthropomorphism",
    name: "Anthropomorphism",
    pronunciation: "an-thruh-puh-mawr-fiz-um",
    definition: "Attributing human characteristics to non-human entities (gods, animals). This figure is closely related to Peacham's treatment of Prosopopoeia, wherein we give human qualities and speech to things without life, stirring the imagination and affections of the hearer.",
    etymology: "Greek: anthropos (human) + morphe (form)",
    example: "The very stones prate of my whereabout.",
    exampleSource: "Macbeth, Act 2, Scene 1",
    additionalExamples: [
      { text: "The moon, methinks, looks with a watery eye.", source: "A Midsummer Night's Dream, Act 3, Scene 1" },
      { text: "Blow, winds, and crack your cheeks! rage! blow!", source: "King Lear, Act 3, Scene 2" },
      { text: "And the trees of the field shall clap their hands.", source: "Isaiah 55:12 (KJV)" },
      { text: "The stars from above shall fight against Sisera.", source: "Judges 5:20 (KJV)" },
      { text: "The ocean called to me, beckoning with its restless waves.", source: "Moana, Moana (2016)" },
      { text: "To infinity and beyond!", source: "Buzz Lightyear, Toy Story (1995)" },
      { text: "The Ring is trying to get back to its master.", source: "Gandalf, The Lord of the Rings: The Fellowship of the Ring (2001)" },
      { text: "The house breathed around her, its old bones creaking.", source: "Modern gothic literature style (2000s)" },
      { text: "My computer hates me today.", source: "Common modern expression (1990s-present)" },
      { text: "Golden slumbers kiss your eyes, / Smiles awake you when you rise.", source: "Thomas Dekker, Patient Grissel (1603)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to Prosopopoeia" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is anthropomorphism?", answer: "Anthropomorphism is the attribution of human characteristics — emotions, motivations, physical traits, or speech — to non-human entities: animals, objects, forces of nature, or abstract concepts. It is closely related to Peacham's figure of prosopopoeia, which gives voice to absent or inanimate things. 'The moon, methinks, looks with a watery eye' (A Midsummer Night's Dream) gives the moon human vision and human grief." },
      { question: "What is the difference between anthropomorphism and personification?", answer: "Personification is the broader rhetorical term — giving human qualities to non-human things. Anthropomorphism typically implies a sustained or complete humanisation rather than a momentary figure: an animal with a fully human personality (Falstaff's horse), a god depicted in human form, or an object with consistent human motivations. In literary analysis, both terms are often used interchangeably, though personification tends to refer to briefer figures." },
      { question: "How does Shakespeare use anthropomorphism?", answer: "Shakespeare anthropomorphises nature throughout the tragedies to signal disorder or sympathy. In King Lear, the storm responds to Lear's madness: 'Blow, winds, and crack your cheeks! rage! blow!' treats the storm as a human participant in Lear's suffering. In Macbeth, 'The very stones prate of my whereabout' makes the physical world a witness and accuser. The anthropomorphism connects the human drama to the natural world, suggesting cosmic significance." },
      { question: "Is anthropomorphism always a deliberate rhetorical choice?", answer: "In literary texts, it is always a meaningful choice — every attribution of human qualities to non-human things invites analysis. In everyday speech, much anthropomorphism is unconscious: 'the computer hates me', 'the market wants stability', 'the law says'. These habitual anthropomorphisms are worth examining for the assumptions they embed — attributing desire to the market, for instance, naturalises economic forces as if they were human agents with preferences." },
      { question: "How do you analyse anthropomorphism in GCSE English?", answer: "Identify what human quality is being attributed to the non-human thing, and then ask why. What is gained by treating this force or object as human? In King Lear, the storm's rage mirrors Lear's — the anthropomorphism suggests that nature itself has joined his grief, making his suffering feel cosmically significant rather than merely personal. Ask: does the anthropomorphism create sympathy, terror, or a sense of the uncanny?" }
    ]
  },
  {
    id: "antimetabole",
    name: "Antimetabole",
    alsoKnownAs: "Reverse Repetition",
    pronunciation: "an-tee-muh-tab-uh-lee",
    definition: "Repetition of words in successive clauses in reverse grammatical order. Peacham places this among the most memorable of figures, noting how the reversal of terms creates a striking counterchange that fixes itself in the memory and delights the understanding.",
    etymology: "Greek: anti (against) + metabole (turning about)",
    example: "I wasted time, and now doth time waste me.",
    exampleSource: "Richard II, Act 5, Scene 5",
    additionalExamples: [
      { text: "Fair is foul, and foul is fair.", source: "Macbeth, Act 1, Scene 1" },
      { text: "In the end, it's not the years in your life that count. It's the life in your years.", source: "Classical Rhetoric" },
      { text: "Pleasure's a sin, and sometimes sin's a pleasure.", source: "Byron, Don Juan" },
      { text: "Ask not what your country can do for you—ask what you can do for your country.", source: "John F. Kennedy, Inaugural Address (1961)" },
      { text: "It's not the size of the dog in the fight, it's the size of the fight in the dog.", source: "Mark Twain (widely quoted in modern sports)" },
      { text: "When the going gets tough, the tough get going.", source: "Joseph P. Kennedy (popularized 1960s)" },
      { text: "Eat to live, not live to eat.", source: "Modern health and wellness saying (attributed to Socrates, popular 1990s-present)" },
      { text: "If you can't be with the one you love, love the one you're with.", source: "Stephen Stills, Love the One You're With (1970)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "A principal figure of counterchange" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Counterchange'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ],
    faqs: [
      { question: "What is antimetabole?", answer: "Antimetabole (also known as reverse repetition) is the repetition of words in successive clauses in reverse grammatical order: A-B then B-A. 'I wasted time, and now doth time waste me' (Richard II) reverses subject and object to create a striking counterchange. Peacham called it a figure of counterchange, noting how the reversal creates a memorable paradox or insight." },
      { question: "What is the difference between antimetabole and chiasmus?", answer: "Both figures involve crossing or reversing elements, so they overlap. Antimetabole repeats the same words in reverse order (A-B → B-A). Chiasmus reverses the grammatical or logical structure without necessarily repeating the same words (A-B → B'-A'). 'Ask not what your country can do for you — ask what you can do for your country' is antimetabole (same words reversed). 'She went in hope, in despair she returned' is chiasmus (structure reversed, words different)." },
      { question: "Why is antimetabole so memorable?", answer: "The human brain responds strongly to pattern and then reversal. Antimetabole sets up an expectation with its first clause and then satisfies it in a surprising way with the second, creating a small cognitive pleasure and fixing the phrase in memory. This is why politicians and speechwriters love it — 'Ask not what your country can do for you' (JFK) has remained memorable for decades precisely because of its reversed structure." },
      { question: "What is the most famous example of antimetabole?", answer: "JFK's 'Ask not what your country can do for you — ask what you can do for your country' is probably the most famous modern example. In Shakespeare, 'Fair is foul, and foul is fair' (Macbeth, Act 1) uses it to establish the inverted moral world of the play from the very first scene. 'I wasted time, and now doth time waste me' (Richard II) is perhaps the most perfectly balanced Shakespearean example." },
      { question: "How do you analyse antimetabole in an essay?", answer: "Identify the two words or phrases being reversed and explain what truth or paradox the reversal reveals. Antimetabole creates a sense of logical inevitability — the reversal makes the statement feel not just true but necessarily true. In Richard II, the reversal of 'I' and 'time' performs the king's loss of agency: he was once the subject who acted; now he is the object of time's action." }
    ]
  },
  {
    id: "antiphrasis",
    name: "Antiphrasis",
    alsoKnownAs: "Ironic Naming",
    pronunciation: "an-tif-ruh-sis",
    definition: "The use of a word in a sense opposite to its proper meaning; irony of one word. Peacham lists this among the tropes of sentences, noting it is a form of irony wherein we signify the contrary by one word alone, as when we call a cruel man 'gentle' in mockery.",
    etymology: "Greek: anti (against) + phrasis (diction)",
    example: "Here's a knock indeed! (said by the Porter regarding a gentle knock)",
    exampleSource: "Macbeth, Act 2, Scene 3",
    additionalExamples: [
      { text: "And Brutus is an honourable man.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "A fine volley of words, gentlemen, and quickly shot off.", source: "Two Gentlemen of Verona, Act 2, Scene 4" },
      { text: "O, what a goodly outside falsehood hath!", source: "The Merchant of Venice, Act 1, Scene 3" },
      { text: "How now, you secret, black, and midnight hags!", source: "Macbeth, Act 4, Scene 1" },
      { text: "Oh, great. Another meeting. Just what I needed.", source: "Common workplace sarcasm (modern usage)" },
      { text: "Yeah, that went well.", source: "Common sarcastic expression (modern usage)" },
      { text: "Nice going, genius.", source: "The Breakfast Club (1985)" },
      { text: "Oh, you're a real Einstein, aren't you?", source: "Common sarcastic expression (1950s-present)" },
      { text: "Well, isn't that special?", source: "The Church Lady, Saturday Night Live (1986)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under Tropes of Sentences" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is antiphrasis?", answer: "Antiphrasis is irony of a single word — using a word in the opposite of its proper meaning, usually in mockery. Peacham listed it among the tropes of sentences, noting it is 'a form of irony wherein we signify the contrary by one word alone.' Calling a brutal man 'gentle', or addressing Iago as 'honest Iago' (Othello), are antiphrasis — the word signals its opposite through tone, context, and the listener's knowledge." },
      { question: "What is the difference between antiphrasis and irony?", answer: "Irony operates at the level of a sentence or larger passage, where the overall meaning is contrary to the stated meaning. Antiphrasis works at the level of a single word — it is irony compressed into one term. Antony's repeated 'Brutus is an honourable man' is irony (sentence-level); calling a known coward a 'lion' is antiphrasis (word-level). In practice, antiphrasis is often the micro-level mechanism that makes ironic sentences work." },
      { question: "How is antiphrasis used in Othello?", answer: "Othello's repeated address to Iago as 'honest Iago' is one of the most devastating uses of dramatic antiphrasis in Shakespeare. The audience knows Iago is anything but honest — each use of 'honest' becomes more ironically charged as the play progresses. By Act 5, when Othello finally recognises Iago's deception, the word 'honest' retroactively becomes a tool of Iago's manipulation: Othello's trust in Iago was built on this repeated false attribution." },
      { question: "How do you identify antiphrasis in a text?", answer: "Look for a word used in a context where it clearly means the opposite — especially when said with evident sarcasm, mockery, or bitter irony. Ask: does the context make the literal meaning impossible? When Antony calls Brutus 'honourable' for the seventh time after systematically exposing his dishonour, 'honourable' has become its opposite. Tone, context, and the speaker's evident attitude are the keys." },
      { question: "What everyday examples of antiphrasis are still common today?", answer: "'Oh great, just what I needed' (in response to a problem), 'Nice going, genius' (to someone who has just blundered), 'Yeah, that went well' (after a disaster) — all are antiphrasis. Modern sarcasm relies heavily on it. The word used is the opposite of what the speaker means, and the audience understands this from tone and context. It is one of the most natural and instinctive of all rhetorical figures." }
    ]
  },
  {
    id: "antirrhesis",
    name: "Antirrhesis",
    alsoKnownAs: "Rejection of Argument",
    pronunciation: "an-ti-ree-sis",
    definition: "The rejection of an argument or opinion as absurd, foolish, or false. Peacham places this among figures of refutation, noting it serveth when we cast away the adversary's argument with contempt, denying it outright as unworthy of serious consideration.",
    etymology: "Greek: anti (against) + rhesis (speech)",
    example: "Thou speak'st like a fool: peace!",
    exampleSource: "King Lear, Act 1, Scene 4",
    additionalExamples: [
      { text: "Away, you mouldy rogue, away!", source: "Henry IV Part 2, Act 2, Scene 4" },
      { text: "O monstrous! O strange! We are haunted.", source: "A Midsummer Night's Dream, Act 3, Scene 1" },
      { text: "Pish! Nonsense!", source: "Classical Rhetoric" },
      { text: "That argument is beneath contempt.", source: "Cicero, Philippics" },
      { text: "That's the most ridiculous thing I've ever heard.", source: "Common Modern Expression (1950s-present)" },
      { text: "You're out of your element, Donny!", source: "Walter Sobchak, The Big Lebowski (1998)" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of refutation" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is antirrhesis?", answer: "Antirrhesis (from Greek: a speaking against) is the outright rejection of an argument, opinion, or claim as absurd, foolish, or beneath contempt. Rather than engaging with the opposing view on its merits, the speaker dismisses it entirely. Peacham placed it among figures of refutation, noting it is used 'when we cast away the adversary's argument with contempt, denying it outright as unworthy of serious consideration.'" },
      { question: "How is antirrhesis different from simple refutation?", answer: "Ordinary refutation engages with the opposing argument — it analyses, challenges, and dismantles it point by point. Antirrhesis refuses to engage at all. The contemptuous dismissal ('Thou speak'st like a fool: peace!') is itself a rhetorical act, implying that the argument is so obviously wrong that engaging with it would dignify it. This can be highly effective in debate, though it risks appearing evasive or arrogant." },
      { question: "How is antirrhesis used in Shakespeare?", answer: "Shakespeare gives antirrhesis most often to characters in authority who have been challenged by those they consider beneath them. 'Away, you mouldy rogue, away!' (Henry IV Part 2) is Falstaff's contemptuous dismissal. Lear uses it repeatedly as his authority crumbles — the vehemence of the rejection reveals how much the challenge threatens him. The figure tends to reveal character as much as it deflects argument." },
      { question: "Why is antirrhesis effective in rhetoric?", answer: "By refusing to engage with an argument, antirrhesis implicitly frames the speaker as too experienced or wise to bother with it. This can shift the audience's perception: if a confident, authoritative speaker dismisses a claim without explanation, the audience may accept the dismissal. It works best when the audience already has doubts about the opposing argument — the dismissal validates those doubts." },
      { question: "What is the risk of using antirrhesis in debate?", answer: "The main risk is that it looks like evasion rather than refutation. If the audience thinks the dismissed argument deserved a genuine response, antirrhesis can backfire — making the speaker look arrogant, weak, or simply unable to answer. Used against a powerful argument, it often fails. Used against an obviously weak or embarrassing claim, it can be devastating." }
    ]
  },
  {
    id: "antisagoge",
    name: "Antisagoge",
    alsoKnownAs: "Compensation",
    pronunciation: "an-ti-suh-goh-jee",
    definition: "Compensation; balancing a negative with a positive in the same sentence. Peacham notes this figure serveth to qualify or temper a harsh statement by adding something favorable, so that the hearer may take comfort even amidst censure or misfortune.",
    etymology: "Greek: anti (against) + sagoge (leading)",
    example: "Though I am poor, yet I am honest.",
    exampleSource: "Common Tudor Expression",
    additionalExamples: [
      { text: "Though she be but little, she is fierce!", source: "A Midsummer Night's Dream, Act 3, Scene 2" },
      { text: "I am a Jew. Hath not a Jew eyes?", source: "The Merchant of Venice, Act 3, Scene 1" },
      { text: "Though I have neither wit, nor words, nor worth... yet I am the people's servant.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "We are afflicted in every way, but not crushed; perplexed, but not in despair.", source: "2 Corinthians 4:8 (KJV)" },
      { text: "It's not much, but it's honest work.", source: "Common Modern Expression (Meme, 2010s)" },
      { text: "I may be slow, but I'm ahead of you.", source: "Common Witty Retort (Modern Usage)" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of qualification and compensation" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "antisthecon",
    name: "Antisthecon",
    pronunciation: "an-tis-thuh-kon",
    definition: "Substitution of one sound or letter for another within a word; a type of metaplasmus. Peacham discusses this among figures affecting the form of words, noting poets employ such changes for metre, rhyme, or to give archaic flavour to their verse.",
    etymology: "Greek: antistoichon (corresponding position)",
    example: "I'm wery much obliged to you, sir, wery much indeed.",
    exampleSource: "The Pickwick Papers, Chapter 10 (Dickens)",
    additionalExamples: [
      { text: "Brid became bird (historical consonant metathesis in English).", source: "Old English to Middle English transition" },
      { text: "Waps for wasp (consonant transposition in regional dialects).", source: "British Regional Dialects" },
      { text: "Dint for dent (vowel substitution in dialectal variation).", source: "Northern English Dialects" },
      { text: "Asteriks for asterisk (sound swap in common speech).", source: "Modern Informal Usage" },
      { text: "Perscription for prescription (consonant transposition).", source: "Common Mispronunciation" },
      { text: "Calvary for cavalry (sound metathesis in common error).", source: "Modern English" },
      { text: "Comfterble for comfortable (sound reorganisation in rapid speech).", source: "Modern Informal English" },
      { text: "Eckcetera for et cetera (sound substitution in casual speech).", source: "Modern English" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of metaplasmus" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is antisthecon?", answer: "Antisthecon (from Greek: corresponding position) is the substitution of one sound or letter for another within a word — a form of metaplasmus affecting a word's internal composition. Peacham discussed it among figures of word-form change, noting that poets use such alterations for metre, rhyme, or to give an archaic or dialectal flavour. In Dickens, Sam Weller's 'wery' for 'very' is antisthecon used to characterise a Cockney accent." },
      { question: "How is antisthecon different from other metaplasmus figures?", answer: "The metaplasmus family includes several sound-change figures. Apocope cuts from the end of a word; prosthesis adds to the beginning; syncope cuts from the middle. Antisthecon is distinctive in that it substitutes one sound or letter for another at an internal position — a consonant or vowel is swapped rather than added or removed. 'Brid' for 'bird' (Old English to Middle English) is a historical antisthecon." },
      { question: "Does antisthecon still happen in modern English?", answer: "Yes — many common mispronunciations are antisthecon in practice. 'Asteriks' for 'asterisk', 'calvary' for 'cavalry', 'perscription' for 'prescription', and 'eckcetera' for 'et cetera' all swap sounds at internal positions. Some of these eventually become accepted variants; others remain markers of informal or uneducated speech. The line between error and figure depends on whether the change is deliberate." },
      { question: "Why do writers use antisthecon in character dialogue?", answer: "Antisthecon in dialogue is a powerful characterisation tool. Dickens uses it systematically for working-class London speech ('wery', 'wale' for 'vale'), signalling social class, education, and regional identity through spelling. The substitution makes the reader hear the character's voice rather than a standardised pronunciation. It tells us who the character is without direct description." },
      { question: "How do you identify antisthecon in a text?", answer: "Look for unusual spellings of ordinary words — particularly in dialogue — where one letter or sound has clearly been substituted for another. Ask whether the substitution is deliberate (and therefore a figure) or accidental. In literary texts, deliberately misspelled dialogue or archaic variants are almost always antisthecon — the writer is representing speech phonetically rather than orthographically." }
    ]
  },
  {
    id: "antithesis",
    name: "Antithesis",
    alsoKnownAs: "Contrast",
    seoTitle: "Antithesis: Definition, Examples & GCSE Analysis",
    seoDescription: "Antithesis places contrasting ideas in balanced phrases. See examples from Hamlet, Dickens and famous speeches, with guidance for GCSE English analysis.",
    pronunciation: "an-tith-uh-sis",
    definition: "The juxtaposition of contrasting ideas in balanced phrases. Peacham notes this figure serveth to set forth the diversity between things, persons, or matters, making each appear more notable by the comparison.",
    etymology: "Greek: anti (against) + tithenai (to place)",
    example: "To be, or not to be, that is the question.",
    exampleSource: "Hamlet, Act 3, Scene 1",
    additionalExamples: [
      { text: "It was the best of times, it was the worst of times.", source: "Dickens, A Tale of Two Cities" },
      { text: "Give me liberty, or give me death.", source: "Patrick Henry" },
      { text: "Love is an ideal thing, marriage a real thing.", source: "Goethe" },
      { text: "Many are called, but few are chosen.", source: "Matthew 22:14 (KJV)" },
      { text: "That's one small step for man, one giant leap for mankind.", source: "Neil Armstrong, Moon Landing (1969)" },
      { text: "Ask not what your country can do for you—ask what you can do for your country.", source: "John F. Kennedy, Inaugural Address (1961)" },
      { text: "You either die a hero, or you live long enough to see yourself become the villain.", source: "Harvey Dent, The Dark Knight (2008)" },
      { text: "In this world nothing can be said to be certain, except death and taxes.", source: "Benjamin Franklin (quoted in modern discourse)" },
      { text: "When they go low, we go high.", source: "Michelle Obama, Democratic National Convention (2016)" },
      { text: "Fair is foul, and foul is fair", source: "Macbeth, Act 1, Scene 1" },
      { text: "All animals are equal, but some animals are more equal than others", source: "Animal Farm, Chapter 10" },
      { text: "I learned to recognise the thorough and primitive duality of man", source: "The Strange Case of Dr Jekyll and Mr Hyde, Chapter 10" },
      { text: "Night's candles are burnt out, and jocund day / Stands tiptoe on the misty mountain tops.", source: "Romeo and Juliet, Act 3, Scene 5" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed as 'Contentio'" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Quarreller'" },
      { author: "Aristotle", work: "Rhetoric", year: "c. 350 BC" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "antonomasia",
    name: "Antonomasia",
    alsoKnownAs: "Descriptive Title",
    pronunciation: "an-tuh-no-may-zhuh",
    definition: "Substitution of a title or epithet for a proper name. Peacham places this among the tropes of words, noting it serveth to express the nature or quality of a person by an epithet rather than using their proper name, as when we call a wise man 'a Solomon' or a tyrant 'a Nero'.",
    etymology: "Greek: anti (instead of) + onomazein (to name)",
    example: "The Almighty hath dealt very bitterly with me.",
    exampleSource: "Ruth 1:20, King James Bible (1611)",
    additionalExamples: [
      { text: "The Stagirite (for Aristotle).", source: "Classical Reference" },
      { text: "The Virgin Queen (for Elizabeth I).", source: "Historical Reference" },
      { text: "The Philosopher (for Aristotle in medieval texts).", source: "Medieval Usage" },
      { text: "Pelides (for Achilles, son of Peleus).", source: "Homer, Iliad" },
      { text: "The King of Pop (for Michael Jackson).", source: "MTV, Music Industry (1980s-present)" },
      { text: "The Iron Lady (for Margaret Thatcher).", source: "Soviet Press, British Politics (1976-present)" },
      { text: "His Airness (for Michael Jordan).", source: "Sports Media, NBA Coverage (1980s-present)" },
      { text: "The Boy Who Lived (for Harry Potter).", source: "J.K. Rowling, Harry Potter Series (1997)" },
      { text: "The Chosen One (for Neo in The Matrix).", source: "The Matrix, Wachowskis (1999)" }
    ],
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under Tropes of Words" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is antonomasia?", answer: "Antonomasia is the substitution of a descriptive title, epithet, or defining quality for a proper name — or conversely, using a famous proper name to stand for a type. Peacham placed it among the tropes of words, noting it 'expresseth the nature or quality of a person by an epithet rather than using their proper name.' Calling someone 'a Solomon' for wisdom, or 'the Virgin Queen' for Elizabeth I, are both antonomasia." },
      { question: "What are the two main forms of antonomasia?", answer: "The first is using a descriptive title instead of a name: 'the Bard' for Shakespeare, 'the Iron Lady' for Thatcher, 'the Philosopher' (medieval usage) for Aristotle. The second reverses this: using a proper name to stand for a quality or type — calling a wise person 'a Solomon', a beautiful woman 'a Helen', a traitor 'a Judas'. Both forms work by compressing a complex identity or quality into a single resonant name or phrase." },
      { question: "How is antonomasia used in modern culture?", answer: "Modern media and journalism rely heavily on antonomasia: 'the King of Pop' (Michael Jackson), 'His Airness' (Michael Jordan), 'the Boy Who Lived' (Harry Potter), 'the Chosen One' (various prophesied heroes). Brand naming often uses antonomasia in reverse — a brand name becomes a generic category ('hoover' for vacuum cleaner, 'google' as a verb for searching). The figure compresses identity and achievement into a single defining phrase." },
      { question: "How does antonomasia relate to epithet?", answer: "Epithet is the figure of adding a descriptive adjective or phrase to a name or noun: 'grey-eyed Athena', 'wily Odysseus', 'dark-hearted Iago'. Antonomasia replaces the name entirely with the descriptive phrase. Both figures characterise through compressed description, but epithet adds to the name while antonomasia substitutes for it. Homer uses both constantly — the epithets define characters through their defining qualities." },
      { question: "How do you identify antonomasia in a text?", answer: "Look for cases where a person is referred to by a title, quality, or descriptive phrase rather than their name — or where a well-known name is used to characterise someone else. Ask: is the writer avoiding the person's actual name, and if so, why? The substitution is never neutral: 'the Almighty' is more reverential than 'God'; 'the Tyrant' is more condemning than the person's name. The choice of substitute reveals the writer's attitude." }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
  },
  {
    id: "aphaeresis",
    name: "Aphaeresis",
    alsoKnownAs: "Dropping Initial Sounds",
    pronunciation: "uh-feer-uh-sis",
    definition: "Loss of a sound or syllable at the beginning of a word. Peacham places this among figures of metaplasmus, whereby a word is altered in its beginning for the sake of metre or to give it an antique or poetic flavour.",
    etymology: "Greek: aphairein (to take away)",
    example: "'Gainst (for Against)",
    exampleSource: "Poetic",
    additionalExamples: [
      { text: "'Twas brillig, and the slithy toves.", source: "Lewis Carroll, Jabberwocky" },
      { text: "'Neath the elms of old Cambridge.", source: "Poetic Usage" },
      { text: "'Mongst (for amongst).", source: "Elizabethan Poetry" },
      { text: "'Fore God, I am no coward.", source: "Henry IV Part 1, Act 2, Scene 4" },
      { text: "'Cause I'm happy (for because).", source: "Pharrell Williams, Happy (2013)" },
      { text: "'Bout time you showed up (for about).", source: "Common Modern Colloquial Speech (1950s-present)" },
      { text: "'Til death do us part (for until).", source: "Wedding Vows, Traditional (modern usage)" },
      { text: "'Round midnight (for around).", source: "Thelonious Monk, Album Title (1957)" },
      { text: "'Sup? (for what's up).", source: "Modern Slang, The Simpsons popularized (1990s-present)" }
    ],
    category: "Grammar",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of metaplasmus" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "apocarteresis",
    name: "Apocarteresis",
    alsoKnownAs: "Utter Despair",
    pronunciation: "ap-oh-kar-ter-ee-sis",
    definition: "Expressing utter despair or giving up all hope. Peacham places this among figures of vehement affection, noting it serveth when the speaker declareth himself utterly undone, forsaken, or past all remedy, moving the hearer to deep compassion or horror.",
    etymology: "Greek: apokarteresis (patience/despair)",
    example: "I am undone! There is no living, none, If Bertram be away.",
    exampleSource: "All's Well That Ends Well, Act 1, Scene 1",
    additionalExamples: [
      { text: "O, I am slain!", source: "Hamlet, Act 3, Scene 4" },
      { text: "All is lost! This foul Egyptian hath betrayed me.", source: "Antony and Cleopatra, Act 4, Scene 12" },
      { text: "I am a man More sinned against than sinning.", source: "King Lear, Act 3, Scene 2" },
      { text: "My God, my God, why hast thou forsaken me?", source: "Psalm 22:1 (KJV)" },
      { text: "It's over. It's all over.", source: "Common Dramatic Expression (Film/TV)" },
      { text: "I have nothing left. Nothing.", source: "Modern Dramatic Dialogue" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of vehement affection" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is apocarteresis?", answer: "Apocarteresis is the figure of utter despair — the speaker declares themselves beyond all help, forsaken, or past all remedy. Peacham placed it among figures of vehement affection, noting it 'moveth the hearer to deep compassion or horror' when the speaker expresses total abandonment of hope. 'I am undone! There is no living, none, If Bertram be away' (All's Well That Ends Well) is its essence: existence itself is declared impossible." },
      { question: "How is apocarteresis different from lament?", answer: "Lament is grief expressed about a loss that has already occurred — the mourning is retrospective. Apocarteresis is the declaration that the situation is irredeemable going forward — there is no possibility of recovery or consolation. Lament says 'this is terrible'; apocarteresis says 'this cannot be survived.' Lear's 'I am a man more sinned against than sinning' contains lament, but 'Never, never, never, never, never' at Cordelia's death is pure apocarteresis." },
      { question: "How is apocarteresis used in Shakespeare's tragedies?", answer: "Shakespeare reserves apocarteresis for the moments of absolute breaking — when characters have passed beyond grief into something that refuses consolation. Antony's 'All is lost! This foul Egyptian hath betrayed me' (Antony and Cleopatra) is apocarteresis of political and personal ruin simultaneously. 'O, I am slain!' (Hamlet) is apocarteresis in its briefest form — the declaration that has no future tense. The figure marks the point of no return." },
      { question: "What is the most famous Biblical example of apocarteresis?", answer: "'My God, my God, why hast thou forsaken me?' (Psalm 22:1, KJV) is perhaps the most resonant example in the entire tradition — a cry of absolute abandonment that became part of the Passion narrative. The figure is appropriate here precisely because it voices total desolation: not grief, not anger, but the sense that the fundamental relationship sustaining existence has been severed. Its power comes from its absolute completeness as a statement of lostness." },
      { question: "How do you analyse apocarteresis in GCSE or A-Level English?", answer: "Identify the moment where a character or speaker declares themselves beyond recovery or consolation — not merely sad but undone. Ask what has brought them to this point and why the writer chooses the figure here rather than a more measured expression of grief. The intensity of apocarteresis signals a turning point: once this is said, the character has no rhetorical or emotional resources left. It is the moment language itself reaches its limit." }
    ]
  },
  {
    id: "apocope",
    name: "Apocope",
    alsoKnownAs: "Dropping Final Sounds",
    pronunciation: "uh-pok-uh-pee",
    definition: "Loss of a sound or syllable at the end of a word. Peacham lists this among figures of metaplasmus, noting poets employ such cutting off of final sounds for the better fitting of words unto the verse.",
    etymology: "Greek: apokope (cutting off)",
    example: "Oft (for Often)",
    exampleSource: "Poetic",
    additionalExamples: [
      { text: "Th' expense of spirit in a waste of shame.", source: "Sonnet 129" },
      { text: "Mov'd (for moved).", source: "Elizabethan Poetry" },
      { text: "Lov'd (for loved).", source: "Poetic Contraction" },
      { text: "E'en (for even).", source: "Renaissance Poetry" },
      { text: "Pic for picture.", source: "Modern Texting and Social Media (2000s-present)" },
      { text: "Info for information.", source: "Modern Business English (1960s-present)" },
      { text: "Fridge for refrigerator.", source: "Common Modern English (1950s-present)" },
      { text: "Lab for laboratory.", source: "Scientific and Academic Usage (1950s-present)" },
      { text: "Convo for conversation.", source: "Modern Slang, Social Media (2010s-present)" }
    ],
    category: "Grammar",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of metaplasmus" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is apocope in rhetoric?", answer: "Apocope (from Greek: cutting off) is the loss or deliberate omission of a sound or syllable from the end of a word. Peacham listed it among the figures of metaplasmus — changes to the form of words. In poetry, apocope allows words to fit the metre: 'oft' for 'often', 'mov'd' for 'moved', 'lov'd' for 'loved'. The word is physically shortened, but the meaning is unchanged." },
      { question: "How is apocope used in Elizabethan and Shakespeare's poetry?", answer: "Elizabethan verse relied heavily on apocope to manage syllable counts. Where 'moved' has two syllables and would disrupt the iambic pentameter, 'mov'd' has one and fits neatly. Shakespeare and his contemporaries routinely wrote contractions like 'lov'd', 'receiv'd', 'th'expense' (for 'the expense'), allowing them to maintain the rhythmic regularity of blank verse without distorting the language." },
      { question: "What is the difference between apocope and elision?", answer: "Both reduce words by cutting sounds. Apocope specifically cuts from the end of a word: 'often' becomes 'oft'. Elision cuts sounds at word boundaries when adjacent vowels meet: 'the apple' becomes 'th'apple' or 'the' loses its vowel before 'expense' giving 'th'expense'. In practice, Elizabethan poets used both techniques interchangeably to manage metre, and the boundary between them can blur." },
      { question: "Is apocope still used in modern English?", answer: "Yes, constantly — though we rarely recognise it as a rhetorical figure. 'Pic' for 'picture', 'info' for 'information', 'fridge' for 'refrigerator', 'lab' for 'laboratory' are all apocope in everyday speech. Text messaging and social media have accelerated this tendency, with clipped forms like 'convo' (conversation) and 'inspo' (inspiration) becoming standard in informal registers." },
      { question: "What is apocope's effect in poetry analysis?", answer: "When you notice contracted forms in verse — 'lov'd' rather than 'loved', 'o'er' rather than 'over' — this is apocope serving the metre. In analysis, you can note that the poet has shaped language to fit the formal requirements of the poem, showing craft and control. Occasionally, the contraction also creates a harder, more urgent sound — 'mov'd' has a sharper finality than the two-syllable 'moved'." }
    ]
  },
  {
    id: "apodixis",
    name: "Apodixis",
    alsoKnownAs: "Evident Demonstration",
    pronunciation: "ap-oh-dik-sis",
    definition: "Proof by evident demonstration; an argument so plain that it proveth itself. Peacham notes this figure is employed when we bring forth a manifest proof or demonstration, so clear and undeniable that it admitteth no contradiction, carrying the force of self-evident truth.",
    etymology: "Greek: apodeixis (demonstration)",
    example: "Look here upon this picture, and on this... See what a grace was seated on this brow.",
    exampleSource: "Hamlet, Act 3, Scene 4",
    additionalExamples: [
      { text: "If you prick us, do we not bleed? If you tickle us, do we not laugh?", source: "The Merchant of Venice, Act 3, Scene 1" },
      { text: "O, she doth teach the torches to burn bright!", source: "Romeo and Juliet, Act 1, Scene 5" },
      { text: "Behold, I show you a mystery.", source: "1 Corinthians 15:51 (KJV)" },
      { text: "The evidence speaks for itself.", source: "Legal and Rhetorical Expression (Modern Usage)" },
      { text: "The numbers don't lie.", source: "Common Modern Expression (Business/Sports)" },
      { text: "The proof is in the pudding.", source: "Traditional Proverb (Modern Usage)" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of proof and demonstration" },
      { author: "Aristotle", work: "Rhetoric", year: "c. 350 BC" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "apophasis",
    name: "Apophasis",
    alsoKnownAs: "Mentioning by Denying",
    pronunciation: "uh-pof-uh-sis",
    definition: "Bringing up a subject by pretending to deny it or pass over it. Peacham treats this as a form of ironia, noting it serveth when the orator seemeth to pass by that which he would most have noted, thereby fixing it more deeply in the hearer's mind by the very act of denial.",
    etymology: "Greek: apophanai (to say no)",
    example: "I come not, friends, to steal away your hearts. I am no orator, as Brutus is; but, as you know me all, a plain blunt man.",
    exampleSource: "Julius Caesar, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "I shall not say that he was a coward, nor that he fled from battle.", source: "Classical Rhetoric" },
      { text: "Far be it from me to dwell upon his weaknesses.", source: "Cicero, Pro Caelio" },
      { text: "I say nothing of his avarice, nothing of his cruelty.", source: "Cicero, In Verrem" },
      { text: "But I pass over these wrongs, I forbear to speak of his treachery.", source: "Classical Oratory" },
      { text: "I'm not saying it was aliens... but it was aliens.", source: "Giorgio Tsoukalos, Ancient Aliens Meme (2010)" },
      { text: "I won't even mention the fact that my opponent has been absent for half the votes.", source: "Common Political Debate Tactic (Modern Usage)" },
      { text: "Not that I'm complaining, but the service here is terrible.", source: "Common Modern Expression (1950s-present)" },
      { text: "I don't want to say I told you so, but... I told you so.", source: "Common Modern Expression (1950s-present)" },
      { text: "I refuse to dignify that question with a response... but let me tell you exactly why it's wrong.", source: "Common Political/Interview Rhetoric (Modern Usage)" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of irony and denial" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Passager'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Vickers, Brian. In Defence of Rhetoric (1988)"
    ]
  },
  {
    id: "aporia",
    name: "Aporia",
    alsoKnownAs: "Feigned Doubt",
    pronunciation: "uh-pawr-ee-uh",
    definition: "Expression of doubt (often feigned) by which a speaker appears uncertain as to what he should think, say, or do. Peacham places this among figures of affection, noting it is used when the orator, being as it were at his wit's end, showeth himself doubtful what to say or do, thereby moving the hearers to compassion or consideration.",
    etymology: "Greek: aporos (without passage)",
    example: "Then must I speak of one that loved not wisely but too well... of one whose hand... threw a pearl away.",
    exampleSource: "Othello, Act 5, Scene 2",
    additionalExamples: [
      { text: "Whether 'tis nobler in the mind to suffer... Or to take arms against a sea of troubles.", source: "Hamlet, Act 3, Scene 1" },
      { text: "I know not 'seems.' 'Tis not alone my inky cloak, good mother.", source: "Hamlet, Act 1, Scene 2" },
      { text: "What shall I do? Speak what? What shall I say?", source: "Romeo and Juliet, Act 3, Scene 2" },
      { text: "How can I then return in happy plight?", source: "Sonnet 28" },
      { text: "I don't know if we should stay or if we should go. I honestly don't know what the right thing to do is.", source: "Common Dramatic Film Dialogue (Modern Usage)" },
      { text: "Should I stay or should I go now? If I go there will be trouble, if I stay it will be double.", source: "The Clash, Should I Stay or Should I Go (1981)" },
      { text: "I find myself at a crossroads... do I choose love or duty?", source: "Common Romance Film Trope (Modern Usage)" },
      { text: "What am I supposed to do? How am I supposed to live without you?", source: "Michael Bolton, How Am I Supposed to Live Without You (1989)" },
      { text: "I honestly don't know anymore. Maybe I'm wrong. Maybe we all are.", source: "Common Modern Dramatic Monologue (Film/TV Usage)" }
    ],
    category: "Pathos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of affection expressing doubt" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Doubtfull'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "aposiopesis",
    name: "Aposiopesis",
    alsoKnownAs: "Breaking Off Mid-Sentence",
    pronunciation: "ap-uh-sy-uh-pee-sis",
    definition: "A sudden breaking off in the midst of a sentence, as if from inability or unwillingness to proceed. Peacham notes this figure is used when the speaker, through vehemence of affection or sudden disturbance of mind, breaketh off his speech ere it be fully ended, leaving the sentence imperfect but the passion perfectly understood.",
    etymology: "Greek: aposiopan (to be silent)",
    example: "I will have such revenges on you both... The things I will do—What they are, yet I know not.",
    exampleSource: "King Lear, Act 2, Scene 4",
    additionalExamples: [
      { text: "I will—but there I leave off.", source: "Othello, Act 4, Scene 1" },
      { text: "Had I but time—as this fell sergeant, death, Is strict in his arrest—O, I could tell you—", source: "Hamlet, Act 5, Scene 2" },
      { text: "If thou didst ever hold me in thy heart, Absent thee from felicity awhile—", source: "Hamlet, Act 5, Scene 2" },
      { text: "O, I die, Horatio; The potent poison quite o'er-crows my spirit—", source: "Hamlet, Act 5, Scene 2" },
      { text: "I am your father—", source: "Darth Vader, Star Wars: The Empire Strikes Back (1980)" },
      { text: "The horror... the horror...", source: "Colonel Kurtz, Apocalypse Now (1979)" },
      { text: "If you only knew the power of—", source: "Darth Vader, Star Wars: The Empire Strikes Back (1980)" },
      { text: "You want to know how I got these scars? My father was—", source: "The Joker, The Dark Knight (2008)" },
      { text: "I could have been a contender. I could have been—", source: "Terry Malloy, On the Waterfront (1954)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of interruption and silence" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Figure of Silence'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ],
    faqs: [
      { question: "What is aposiopesis?", answer: "Aposiopesis (from Greek: to fall silent) is a sudden breaking off in the middle of a sentence, as though the speaker cannot or will not continue. Peacham described it as the speaker 'breaketh off his speech ere it be fully ended, leaving the sentence imperfect but the passion perfectly understood.' It is the figure of the unfinished thought — the blank at the end of the sentence is charged with meaning." },
      { question: "How do you identify aposiopesis in a text?", answer: "Look for sentences that are grammatically incomplete — they begin a thought and then stop, typically marked by a dash or trailing ellipsis. The test is whether what is left unsaid is emotionally significant. 'I will have such revenges on you both — what they are, yet I know not' (King Lear) breaks off because rage has outrun language. The incompleteness is the point." },
      { question: "What is the difference between aposiopesis and ellipsis?", answer: "Ellipsis omits words that are grammatically recoverable — the meaning is complete even without the omitted words. Aposiopesis breaks off because the speaker is unwilling or unable to continue — the sentence is genuinely unfinished and the unspoken words are important. Ellipsis creates efficiency; aposiopesis creates emotional intensity, suspense, or menace through deliberate incompletion." },
      { question: "How is aposiopesis used in Shakespeare?", answer: "Shakespeare uses aposiopesis at moments of extreme emotion — grief, rage, or horror — when language fails the character. Hamlet's dying speech fragments into broken clauses: 'Had I but time — as this fell sergeant, death, is strict in his arrest — O, I could tell you —'. The dashes perform the collapse of speech under the pressure of death. The unsaid content is felt more powerfully for being withheld." },
      { question: "How do you analyse aposiopesis for A-Level English?", answer: "Focus on what the break reveals about the speaker's state of mind. What was about to be said, and why couldn't it be? Is the break caused by overwhelming emotion, deliberate menace (withholding the threat), or a moment of self-censorship? The gap in the sentence invites the reader to complete it — which itself is an act of imagination that draws them deeper into the drama." }
    ]
  },
  {
    id: "apostrophe",
    name: "Apostrophe",
    alsoKnownAs: "Addressing the Absent",
    pronunciation: "uh-pos-truh-fee",
    definition: "A sudden turn from the general audience to address a specific group or personified abstraction. Peacham places this among figures of passion, noting it serveth when the speaker, moved by vehement affection, turneth his speech to address the absent or the dead.",
    etymology: "Greek: apostrephein (to turn away)",
    example: "O, pardon me, thou bleeding piece of earth...",
    exampleSource: "Julius Caesar, Act 3, Scene 1",
    additionalExamples: [
      { text: "O Romeo, Romeo! wherefore art thou Romeo?", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "Blow, blow, thou winter wind! Thou art not so unkind As man's ingratitude.", source: "As You Like It, Act 2, Scene 7" },
      { text: "O Death, where is thy sting? O grave, where is thy victory?", source: "1 Corinthians 15:55 (KJV)" },
      { text: "Come, thou mortal wretch, With thy sharp teeth this knot intrinsicate Of life at once untie.", source: "Antony and Cleopatra, Act 5, Scene 2" },
      { text: "O Captain! My Captain! Our fearful trip is done.", source: "Dead Poets Society, quoting Walt Whitman (1989)" },
      { text: "Wilson! Wilson, I'm sorry! Wilson!", source: "Chuck Noland, Cast Away (2000)" },
      { text: "Stella! Hey, Stella!", source: "Stanley Kowalski, A Streetcar Named Desire (1951)" },
      { text: "O, Fortuna! Like the moon, ever changing.", source: "Carl Orff, Carmina Burana (1937, widely used in modern film)" },
      { text: "Hello, darkness, my old friend, I've come to talk with you again.", source: "Simon & Garfunkel, The Sound of Silence (1964)" },
      { text: "Hark, hark! the lark at heaven's gate sings, and Phoebus 'gins arise.", source: "Shakespeare, Cymbeline, Act 2, Scene 3" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed under Figures of Sentences" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Turne tale'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Culler, Jonathan. The Pursuit of Signs (1981)",
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "ara",
    name: "Ara",
    alsoKnownAs: "Cursing",
    pronunciation: "ahr-uh",
    definition: "Cursing or invoking evil upon someone or something. Peacham places this among figures of exclamation, calling it a form whereby the speaker, being moved by extreme passion, calleth down curses, plagues, or destruction upon his adversary, stirring in hearers both fear and indignation.",
    etymology: "Latin: ara (altar/pledge)",
    example: "A plague o' both your houses!",
    exampleSource: "Romeo and Juliet, Act 3, Scene 1",
    additionalExamples: [
      { text: "All the infections that the sun sucks up From bogs, fens, flats, on Prosper fall.", source: "The Tempest, Act 2, Scene 2" },
      { text: "The red pestilence strike all trades in Rome!", source: "Coriolanus, Act 4, Scene 1" },
      { text: "Cursed be the hand that made these fatal holes!", source: "Richard III, Act 1, Scene 2" },
      { text: "Let thy spiders, that suck up thy venom, And heavy-gaited toads lie in their way.", source: "Richard II, Act 3, Scene 2" },
      { text: "I hope your conscience is eating you alive.", source: "Common Modern Expression (1950s-present)" },
      { text: "A curse on both your houses!", source: "Modern adaptation of Shakespeare, common usage" },
      { text: "May you live in interesting times.", source: "Purported Chinese Curse, popularized in Western culture (1950s-present)" },
      { text: "Shame on you! May your karma catch up with you.", source: "Modern Spiritual/Colloquial Expression (1990s-present)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of exclamation and imprecation" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "articulus",
    name: "Articulus",
    alsoKnownAs: "Staccato Clauses",
    pronunciation: "ar-tik-yoo-lus",
    definition: "Short staccato clauses without conjunctions, creating a rapid, punchy effect. Peacham terms this a cutting of the period into small members, omitting conjunctions to give swiftness and force to speech, as when a speaker delivers matters in haste or passion.",
    etymology: "Latin: articulus (joint/small part)",
    example: "I came. I saw. I conquered.",
    exampleSource: "Julius Caesar (Historical)",
    additionalExamples: [
      { text: "Mad world. Mad kings. Mad composition.", source: "King John, Act 2, Scene 1" },
      { text: "Fire. Famine. Sword. Tempest.", source: "Coriolanus, Act 1, Scene 1" },
      { text: "Blood. Toil. Tears. Sweat.", source: "Winston Churchill (1940)" },
      { text: "Reduce. Reuse. Recycle.", source: "Environmental Campaign (1970s-present)" },
      { text: "Just do it.", source: "Nike Slogan (1988)" },
      { text: "Stay hungry. Stay foolish.", source: "Steve Jobs, Stanford Commencement (2005)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of brevity and force" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is articulus?", answer: "Articulus (from Latin: joint or small part, also called asyndeton by some rhetoricians) is the use of short, sharp clauses without conjunctions, creating a rapid, staccato effect. Peacham described it as 'a cutting of the period into small members, omitting conjunctions to give swiftness and force to speech.' 'I came. I saw. I conquered.' is its definitive example: three blows, no connective tissue." },
      { question: "How is articulus different from asyndeton?", answer: "Articulus and asyndeton overlap significantly — both omit conjunctions. The distinction is one of emphasis: asyndeton focuses on the omission of connectives (and, but, or) creating pace; articulus focuses on the brevity and separateness of the clauses themselves, which are typically very short and of roughly equal length. 'Blood. Toil. Tears. Sweat.' (Churchill) is articulus — each item is a separate blow, hammered home individually." },
      { question: "Why is articulus so effective in speeches and persuasion?", answer: "The absence of connectives removes the softening, qualifying effect of 'and' and 'but'. Each clause stands alone, complete, final. This gives articulus a decisive, authoritative quality — the speaker is not arguing, they are stating facts. Churchill's 'Blood. Toil. Tears. Sweat.' does not ask permission or offer qualifications: the nation's sacrifice is simply announced, clause by blunt clause." },
      { question: "What are famous modern examples of articulus?", answer: "Marketing slogans often use articulus: 'Just do it' (Nike), 'Stay hungry. Stay foolish' (Steve Jobs), 'Reduce. Reuse. Recycle.' Each uses the staccato brevity of articulus to create memorability and authority. Political speeches use it to convey decisiveness. The pattern 'noun. noun. noun.' or 'verb. verb. verb.' cuts through complexity and projects confidence." },
      { question: "How do you analyse articulus in an essay?", answer: "Note the absence of conjunctions and the resulting rhythmic effect — each clause hits like a separate percussion beat. Ask what the brevity communicates about the speaker's tone or attitude. Does the lack of connectives create urgency, decisiveness, or contempt? 'Mad world. Mad kings. Mad composition.' (King John) uses articulus to convey overwhelm: the speaker cannot even form full sentences, only react to each new outrage in turn." }
    ]
  },
  {
    id: "archaism",
    name: "Archaism",
    pronunciation: "ar-kay-iz-um",
    definition: "Use of an obsolete or old-fashioned word or phrase. Peacham notes that ancient and unusual words may lend gravity and majesty to speech, yet warns against excess, for words too far out of use may breed obscurity rather than dignity.",
    etymology: "Greek: archaios (ancient)",
    example: "Methinks I see my father.",
    exampleSource: "Hamlet, Act 1, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "Hark! What news brings yon herald?", source: "Medieval Drama" },
      { text: "Prithee, gentle friend, stay awhile.", source: "Elizabethan Drama" },
      { text: "Anon, anon, sir! Score a pint of bastard in the Half-moon.", source: "Henry IV Part 1, Act 2, Scene 4" },
      { text: "Marry, this is miching mallecho; it means mischief.", source: "Hamlet, Act 3, Scene 2" },
      { text: "Hear me and rejoice! You have had the privilege of being saved by the Great Titan.", source: "Ebony Maw, Avengers: Infinity War (2018)" },
      { text: "Thou shalt not pass!", source: "Gandalf, The Lord of the Rings: The Fellowship of the Ring (2001)" },
      { text: "Fare thee well, my own true love.", source: "Bob Dylan, Fare Thee Well (1963)" },
      { text: "Wherefore art thou headed, young traveler?", source: "Fantasy RPG dialogue trope (Modern Gaming, 1990s-present)" },
      { text: "Lo and behold, the chosen one has arrived.", source: "Common fantasy/sci-fi narrative device (Modern Usage)" }
    ],
    category: "Grammar",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Discussed in relation to proper diction" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "assonance",
    name: "Assonance",
    pronunciation: "as-uh-nuhns",
    definition: "Repetition of similar vowel sounds, preceded and followed by different consonants. Peacham treats this under figures of sound, noting how the recurrence of like sounds delighteth the ear and bindeth verses together in pleasant harmony.",
    etymology: "Latin: adsonare (to respond to)",
    example: "Is crimson in thy lips and in thy cheeks...",
    exampleSource: "Romeo and Juliet, Act 5, Scene 3",
    additionalExamples: [
      { text: "Tyger! Tyger! burning bright, In the forests of the night.", source: "Blake, The Tyger" },
      { text: "Hear the mellow wedding bells, golden bells!", source: "Poe, The Bells" },
      { text: "Season of mists and mellow fruitfulness.", source: "Keats, To Autumn" },
      { text: "Deep into that darkness peering, long I stood there wondering, fearing.", source: "Poe, The Raven" },
      { text: "Hear the lark and harken to the barking of the dark fox gone to ground.", source: "Pink Floyd, Grantchester Meadows (1969)" },
      { text: "I like Ike.", source: "Dwight D. Eisenhower Campaign Slogan (1952)" },
      { text: "The rain in Spain stays mainly in the plain.", source: "My Fair Lady (1964)" },
      { text: "Go slow on the road.", source: "Traffic Safety Slogan (Modern Usage)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of sound and repetition" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Fussell, Paul. Poetic Meter and Poetic Form (1979)"
    ]
  },
  {
    id: "asphalia",
    name: "Asphalia",
    alsoKnownAs: "Offering Surety",
    pronunciation: "as-fay-lee-uh",
    definition: "Offering oneself as surety for the truth of what is said; an assurance of safety or solemn promise. Peacham notes this figure serveth when the speaker pledgeth himself as guarantee, inviting punishment upon his own head if his words prove false, thereby adding great weight and credibility to his speech.",
    etymology: "Greek: asphaleia (security/safety)",
    example: "If I prove false, let every eye negotiate for itself, and trust no agent.",
    exampleSource: "Much Ado About Nothing, Act 2, Scene 1",
    additionalExamples: [
      { text: "I'll stake my reputation on it.", source: "Common Expression (Modern Usage)" },
      { text: "On my honour, I speak true.", source: "Renaissance Drama" },
      { text: "If it be not so, I am your servant forever.", source: "Classical Rhetoric" },
      { text: "I give you my word as a gentleman.", source: "Jane Austen Era Expression" },
      { text: "You have my word.", source: "Common Modern Expression (Film/TV)" },
      { text: "I guarantee it.", source: "Modern Advertising/Business" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of assurance and confirmation" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is asphalia?", answer: "Asphalia (from Greek: asphaleia, security or safety) is the figure of offering oneself as surety for the truth of one's words — a solemn pledge of personal responsibility. Peacham noted it 'serveth when the speaker pledgeth himself as guarantee, inviting punishment upon his own head if his words prove false, thereby adding great weight and credibility to his speech.' It is the rhetorical equivalent of swearing an oath." },
      { question: "How does asphalia work as a persuasive technique?", answer: "By staking one's own reputation, honour, or wellbeing on the truth of a claim, the speaker signals absolute confidence and invites the audience's trust. The personal risk functions as evidence: a speaker who offers themselves as guarantee has no motive to lie, since the consequences of deception would fall on them. Asphalia is most powerful when the audience already respects or fears the speaker." },
      { question: "What is the difference between asphalia and simple assertion?", answer: "A plain assertion makes a claim: 'I speak the truth.' Asphalia adds a self-binding element: 'If I prove false, let me be punished accordingly.' The difference is the speaker's skin in the game. This transforms the assertion from a statement into a pledge — and pledges, in cultures that take personal honour seriously, carry far more weight than statements." },
      { question: "How is asphalia related to ethos in classical rhetoric?", answer: "Asphalia is a figure of ethos — it works by building the speaker's credibility and personal integrity. When a speaker offers themselves as surety, they are putting their character at stake. If the audience trusts the speaker's character, the pledge is persuasive. If they distrust the speaker, the pledge is worthless or even suspicious. Asphalia is therefore only as powerful as the speaker's existing reputation." },
      { question: "Can asphalia be used manipulatively?", answer: "Yes — a dishonest speaker can use asphalia to create a false impression of sincerity. If the audience cannot verify the claim, and if the promised consequences for lying are vague or unenforceable, asphalia becomes an empty rhetorical gesture. 'You have my word' is only as good as the speaker's word. In dramatic writing, characters who make elaborate pledges of sincerity are often the most likely to be lying." }
    ]
  },
  {
    id: "asteismus",
    name: "Asteismus",
    alsoKnownAs: "Urbane Mockery",
    pronunciation: "as-tee-iz-mus",
    definition: "Facetious or mocking wit; a polite or genteel irony. Peacham places this among figures of merry scoffing, noting it is an urbane and civil jesting whereby one giveth a witty answer or turneth another's words to a different meaning, after the manner of courtly speakers.",
    etymology: "Greek: asteios (of the city/witty)",
    example: "POLONIUS: What do you read, my lord? HAMLET: Words, words, words.",
    exampleSource: "Hamlet, Act 2, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "He jests at scars that never felt a wound.", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "Truly, thou art damned, like an ill-roasted egg, all on one side.", source: "As You Like It, Act 3, Scene 2" },
      { text: "Thou art a very ragged wart.", source: "Henry IV Part 2, Act 3, Scene 2" },
      { text: "More of your conversation would infect my brain.", source: "Coriolanus, Act 2, Scene 1" },
      { text: "That's what she said.", source: "Michael Scott, The Office (2005-2013)" },
      { text: "I find your lack of faith disturbing.", source: "Darth Vader, Star Wars: A New Hope (1977)" },
      { text: "Cool story, bro.", source: "Internet meme, popularized (2009-present)" },
      { text: "Oh, I'm sorry. Did the middle of my sentence interrupt the beginning of yours?", source: "Common witty retort (Modern Usage)" },
      { text: "I'd agree with you, but then we'd both be wrong.", source: "Modern sardonic wit (Popularized 1990s-present)" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of merry scoffing" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Merry scoffe'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "asyndeton",
    name: "Asyndeton",
    alsoKnownAs: "Omitting Conjunctions",
    pronunciation: "uh-sin-duh-ton",
    definition: "Omission of conjunctions between coordinate phrases, clauses, or words. Peacham notes this figure serveth to express haste, vehemence, or passionate enumeration, for by cutting off conjunctions the speech runneth more swiftly and striketh with greater force.",
    etymology: "Greek: a (not) + syndetos (bound together)",
    example: "Are all thy conquests, glories, triumphs, spoils, Shrunk to this little measure?",
    exampleSource: "Julius Caesar, Act 3, Scene 1",
    additionalExamples: [
      { text: "I came, I saw, I conquered.", source: "Julius Caesar (Historical)" },
      { text: "A squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner!", source: "A Christmas Carol, Stave 1 (Dickens)" },
      { text: "We shall fight on the beaches, we shall fight on the landing grounds, we shall fight in the fields.", source: "Churchill (Classical Style)" },
      { text: "Fire, famine, sword, tempest.", source: "Coriolanus, Act 1, Scene 1" },
      { text: "Disorders, horrors, fears, dreams, apparitions.", source: "Richard III, Act 1, Scene 4" },
      { text: "Reduce. Reuse. Recycle.", source: "Environmental Campaign Slogan (1970s-present)" },
      { text: "Government of the people, by the people, for the people.", source: "Abraham Lincoln, Gettysburg Address (1863)" },
      { text: "Blood, toil, tears, sweat.", source: "Winston Churchill, First Speech as Prime Minister (1940)" },
      { text: "Vaulting ambition, which o'erleaps itself", source: "Macbeth, Act 1, Scene 7" },
      { text: "Eye hath not seen, nor ear heard, neither have entered into the heart of man, the things which God hath prepared for them that love him.", source: "1 Corinthians 2:9 (KJV)" }
    ],
    category: "Grammar",
    difficulty: "Scholar",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures affecting syntax" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "auxesis",
    name: "Auxesis",
    alsoKnownAs: "Intensification",
    pronunciation: "awk-see-sis",
    definition: "Gradual increase in intensity of meaning with words arranged in ascending order of importance. Peacham places this among figures of amplification, noting it serveth when words or clauses rise by degrees from the lesser to the greater, carrying the hearer's mind upward to the height of the matter.",
    etymology: "Greek: auxein (to increase)",
    example: "It is a sin to swear unto a sin, But greater sin to keep a sinful oath.",
    exampleSource: "Henry VI Part 2, Act 5, Scene 1",
    additionalExamples: [
      { text: "I am distressed, I am troubled, I am in despair.", source: "Classical Oratory" },
      { text: "One woe doth tread upon another's heel, So fast they follow.", source: "Hamlet, Act 4, Scene 7" },
      { text: "First he denied you had in him no right, Then he protested, threatened, swore.", source: "Comedy of Errors, Act 4, Scene 2" },
      { text: "But in them nature's copy's not eterne.", source: "Macbeth, Act 3, Scene 2" },
      { text: "First they ignore you, then they laugh at you, then they fight you, then you win.", source: "Attributed to Gandhi (popularized 1990s-present)" },
      { text: "I am not in danger, Skyler. I am the danger.", source: "Walter White, Breaking Bad (2011)" },
      { text: "I'm not upset that you lied to me, I'm upset that from now on I can't believe you.", source: "Friedrich Nietzsche (widely quoted modern)" },
      { text: "Not good. Not great. The best.", source: "Modern advertising formula (1980s-present)" },
      { text: "Concern, alarm, outrage, action.", source: "Environmental activism rhetoric (Modern Usage)" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of amplification" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Advauncer'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  // B
  {
    id: "barbarism",
    name: "Barbarism",
    pronunciation: "bar-buh-riz-um",
    definition: "A mistake in the form of a word, or use of a foreign or non-standard word. Peacham counts this among vices of speech rather than ornaments, noting it occurreth when one useth words corrupted from their true form, or foreign terms without necessity, offending against the purity of the language.",
    etymology: "Greek: barbarismos (foreign speech)",
    example: "He is too picked, too spruce, too affected, too odd, as it were, too peregrinate.",
    exampleSource: "Love's Labour's Lost, Act 5, Scene 1 (mocking affected foreign terms)",
    additionalExamples: [
      { text: "Thou hast most traitorously corrupted the youth of the realm in erecting a grammar school.", source: "Henry VI Part 2, Act 4, Scene 7 (misuse of 'erecting')" },
      { text: "Thrasonical: puffed up with vanity like Thraso.", source: "As You Like It, Act 5, Scene 2 (coined from Latin character name)" },
      { text: "Honorificabilitudinitatibus.", source: "Love's Labour's Lost, Act 5, Scene 1 (absurdly long Latinate word)" },
      { text: "The fantastical terms and inkhorn phrases that pedants use.", source: "Ben Jonson, Poetaster" },
      { text: "Irregardless of what you think.", source: "Common Usage" },
      { text: "Supposably, that's incorrect.", source: "Joey Tribbiani, Friends (1994-2004)" },
      { text: "I could care less about your opinings.", source: "Common Usage" },
      { text: "Expresso with extra cream.", source: "Common Usage" },
      { text: "Nucular power is the future.", source: "George W. Bush, Various Speeches (2000s)" },
      { text: "It's a whole nother thing entirely.", source: "Common Usage" }
    ],
    category: "Grammar",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among vices of speech" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "bdelygmia",
    name: "Bdelygmia",
    alsoKnownAs: "Abominatio, Expression of Loathing",
    pronunciation: "del-ig-mee-uh",
    definition: "Expression of hatred or abhorrence. Peacham places this among figures of exclamation, noting it is a vehement expression of loathing whereby the speaker poureth forth his detestation in words of extremity, moving the hearers to share in his abhorrence.",
    etymology: "Greek: bdelygma (abomination); Latin: abominatio",
    example: "You common cry of curs! whose breath I hate As reek o' the rotten fens...",
    exampleSource: "Coriolanus, Act 3, Scene 3",
    additionalExamples: [
      { text: "Out, damned spot! out, I say!", source: "Macbeth, Act 5, Scene 1" },
      { text: "O villain, villain, smiling, damned villain!", source: "Hamlet, Act 1, Scene 5" },
      { text: "Thou art a boil, A plague sore, an embossed carbuncle.", source: "King Lear, Act 2, Scene 4" },
      { text: "Hear, Nature, hear! Dear goddess, hear! Suspend thy purpose if thou didst intend to make this creature fruitful.", source: "King Lear, Act 1, Scene 4" },
      { text: "You are not worth the dust which the rude wind Blows in your face.", source: "King Lear, Act 4, Scene 2" },
      { text: "Out, dunghill! Darest thou brave a nobleman?", source: "King John, Act 4, Scene 3" },
      { text: "How long, O Catiline, will you abuse our patience?", source: "Cicero, First Catiline Oration (63 BC)" },
      { text: "I'm as mad as hell, and I'm not going to take this anymore!", source: "Howard Beale, Network (1976)" },
      { text: "You can't handle the truth!", source: "Col. Jessup, A Few Good Men (1992)" },
      { text: "I am the one who knocks!", source: "Walter White, Breaking Bad (2011)" },
      { text: "You absolute donut!", source: "Gordon Ramsay, Various TV Shows (2000s-present)" }
    ],
    category: "Pathos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of exclamation expressing loathing" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "bomphiologia",
    name: "Bomphiologia",
    alsoKnownAs: "Pompous Speech",
    pronunciation: "bom-fee-oh-loh-jee-uh",
    definition: "Bombastic, pompous speech; bragging. Peacham counts this among vices of style, noting it is when one useth swelling words and boastful phrases beyond what the matter requireth, puffing up small things with great terms to appear more magnificent.",
    etymology: "Greek: bomphios (cocoon/swelling) + logos (word)",
    example: "I have done the state some service, and they know't.",
    exampleSource: "Othello, Act 5, Scene 2 (Othello's final defense)",
    additionalExamples: [
      { text: "I am Sir Oracle, And when I ope my lips, let no dog bark!", source: "The Merchant of Venice, Act 1, Scene 1" },
      { text: "My deeds upon my head! I crave the law.", source: "The Merchant of Venice, Act 4, Scene 1" },
      { text: "I am Duchess of Malfi still.", source: "Webster, The Duchess of Malfi" },
      { text: "Was the hope drunk Wherein you dressed yourself?", source: "Macbeth, Act 1, Scene 7 (Lady Macbeth's pompous rebuke)" },
      { text: "I am inevitable.", source: "Thanos, Avengers: Endgame (2019)" },
      { text: "I am the greatest of all time!", source: "Muhammad Ali, Various Interviews (1960s-1970s)" },
      { text: "I alone can fix it.", source: "Donald Trump, Republican National Convention (2016)" },
      { text: "I'm kind of a big deal. People know me.", source: "Ron Burgundy, Anchorman (2004)" },
      { text: "I am the Senate.", source: "Emperor Palpatine, Star Wars: Revenge of the Sith (2005)" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among vices of swelling style" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Bragging'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "brachylogia",
    name: "Brachylogia",
    alsoKnownAs: "Brevity",
    pronunciation: "brak-uh-loh-jee-uh",
    definition: "Brevity of diction; omitted conjunctions between single words. Peacham notes this figure serveth when the orator, aiming at force and swiftness, cutteth short his speech to bare essential words, leaving out connectives that would slow the pace and weaken the effect.",
    etymology: "Greek: brachys (short) + logos (word)",
    example: "Love, friendship, charity, are subjects all To envious and calumniating time.",
    exampleSource: "Troilus and Cressida, Act 3, Scene 3",
    additionalExamples: [
      { text: "Brevity is the soul of wit.", source: "Hamlet, Act 2, Scene 2" },
      { text: "Words, words, words.", source: "Hamlet, Act 2, Scene 2" },
      { text: "Life, death, honour, shame.", source: "Richard II, Act 1, Scene 2" },
      { text: "Sword, fire, death, destruction.", source: "King John, Act 2, Scene 1" },
      { text: "Just do it.", source: "Nike Advertising Slogan (1988)" },
      { text: "Think different.", source: "Apple Advertising Slogan (1997)" },
      { text: "I'm lovin' it.", source: "McDonald's Advertising Slogan (2003)" },
      { text: "Got milk?", source: "California Milk Processor Board (1993)" },
      { text: "Less talk, more action.", source: "Modern business maxim (1980s-present)" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of brevity" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  // C
  {
    id: "cacemphaton",
    name: "Cacemphaton",
    pronunciation: "kak-em-fuh-ton",
    definition: "An expression that is deliberately foul or ill-sounding. Peacham places this among the vices of speech, noting it occurreth when words of ill sound or offensive meaning are used, whether through negligence or for deliberate effect of disgust or contempt.",
    etymology: "Greek: kakos (bad) + emphasis (diction)",
    example: "Thou cream-faced loon! Where got'st thou that goose look?",
    exampleSource: "Macbeth, Act 5, Scene 3 (Shakespeare)",
    additionalExamples: [
      { text: "You starvelling, you elf-skin, you dried neat's-tongue!", source: "Henry IV Part 1, Act 2, Scene 4" },
      { text: "Thou clay-brained guts, thou knotty-pated fool!", source: "Henry IV Part 1, Act 2, Scene 4" },
      { text: "A plague upon this howling!", source: "The Tempest, Act 1, Scene 1" },
      { text: "You blithering idiot!", source: "British colloquialism, popularized (1950s-present)" },
      { text: "You mouth-breathing basement dweller!", source: "Modern internet insult culture (2000s-present)" },
      { text: "You festering pile of mediocrity!", source: "Gordon Ramsay style invective (Modern Usage)" },
      { text: "Shut your festering gob, you tit!", source: "Monty Python and the Holy Grail (1975)" },
      { text: "You're a disgrace to the uniform, a blight on humanity, a stain on existence!", source: "Military drill sergeant archetype (Film/TV, Modern Usage)" }
    ],
    category: "Pathos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among vices of speech involving ill-sounding words" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is cacemphaton?", answer: "Cacemphaton (from Greek: kakos, bad + emphasis, diction) is an expression that is deliberately foul or ill-sounding — an insult, a contemptuous outburst, or words chosen for their ugly, abrasive quality. Peacham placed it among the vices of speech, but like many 'vices' in rhetoric, it can be deployed deliberately for effect. Macbeth's 'Thou cream-faced loon!' is a fine example: the insult is ugly in both meaning and sound." },
      { question: "What is the difference between cacemphaton and cacophony?", answer: "Cacophony refers to harsh, discordant sounds used for atmospheric effect — the clash and grind of consonants evoking violence, chaos, or ugliness. Cacemphaton is specifically about offensive, degrading, or contemptible diction — words chosen for their foul meaning or repellent associations as much as their sound. A passage can have cacophony without offensive content; cacemphaton is about the vulgarity or ugliness of the words themselves." },
      { question: "Can cacemphaton be used deliberately for effect?", answer: "Yes — it is regularly used for comic effect, to characterise speakers, or to convey extreme contempt. Falstaff's torrents of abuse ('you starvelling, you elf-skin, you dried neat's-tongue!') are deliberately excessive and comic. Macbeth uses cacemphaton to vent his terror and fury. The ugliness of the language is expressive — it tells us about the emotional state and social manner of the speaker." },
      { question: "How is cacemphaton used in Shakespeare's histories and tragedies?", answer: "In the histories, cacemphaton often marks moments of social disorder or contempt across class lines. In the tragedies, it signals emotional disintegration — characters who spoke with elevated rhetoric earlier resort to ugly, degrading language under pressure. Macbeth's 'cream-faced loon' in Act 5 is symptomatic of his unravelling: the king who spoke in images of kingship now flings insults like a tavern brawler." },
      { question: "How do you identify cacemphaton in a text?", answer: "Look for language that is deliberately ugly, insulting, or contemptible — words chosen for their degrading quality, foul associations, or sheer verbal violence. Ask: is the speaker using language that sounds or feels repellent? Is the ugliness of the diction itself part of the meaning? If the passage's power comes significantly from its offensive or abrasive word choices, cacemphaton is at work." }
    ]
  },
  {
    id: "cacophony",
    name: "Cacophony",
    alsoKnownAs: "Harsh Sounds",
    pronunciation: "kuh-kof-uh-nee",
    definition: "Harsh, discordant sounds deliberately employed for rhetorical effect. Peacham warns against unintentional harshness of sound, but notes that skilled orators may employ such grating combinations purposefully to evoke feelings of discord, violence, or disorder in the hearer.",
    etymology: "Greek: kakos (bad) + phone (sound)",
    example: "I detest / The rascal yelps of such a common herd.",
    exampleSource: "Coriolanus (Adapted)",
    additionalExamples: [
      { text: "And piles of putrified heads, raw ribs of beasts.", source: "Marlowe, Tamburlaine" },
      { text: "The crows and choughs that wing the midway air Show scarce so gross as beetles.", source: "King Lear, Act 4, Scene 6" },
      { text: "Grating shock of wrathful iron arms.", source: "Richard II, Act 1, Scene 3" },
      { text: "Harsh thunder doth rend the region.", source: "Hamlet, Act 2, Scene 2" },
      { text: "The clashing, crashing, gnashing of the Terminator's metal endoskeleton.", source: "The Terminator (1984)" },
      { text: "Twisted, tortured, throttled screams echoed through the dungeon.", source: "Game of Thrones, Various Episodes (2011-2019)" },
      { text: "The screeching, scratching, scraping of chalk on the blackboard.", source: "Jaws (1975), Quint's Introduction" },
      { text: "Crunching, crackling, crushing bones beneath the monster's feet.", source: "Jurassic Park (1993)" },
      { text: "The grinding, grating, groaning of rusted gears.", source: "WALL-E (2008)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to vices of sound and pronunciation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Preminger, Alex & T.V.F. Brogan. The New Princeton Encyclopedia of Poetry and Poetics (1993)"
    ],
    faqs: [
      { question: "What is cacophony in rhetoric?", answer: "Cacophony is the deliberate use of harsh, discordant, or grating sounds to create an effect of violence, chaos, ugliness, or horror. Peacham warns against unintentional harshness of sound as a vice, but notes that skilled writers may employ it purposefully. The grinding, clashing, spitting consonants of Macbeth's Porter scene — 'Here's a knocking indeed!' — use cacophony to introduce disorder and moral ugliness into the castle." },
      { question: "What is the difference between cacophony and euphony?", answer: "Euphony is the opposite figure — the use of pleasing, harmonious sounds to create a sense of beauty, calm, or music. Keats's 'Season of mists and mellow fruitfulness' is rich euphony; Macbeth's 'the multitudinous seas incarnadine' mingles both. Writers choose between them depending on subject: love poetry tends toward euphony, battle poetry and horror toward cacophony. The sounds of language are never neutral — they carry emotional charge." },
      { question: "How do you identify cacophony in a text?", answer: "Listen to the sounds — read the passage aloud or sub-vocalise it. Do the consonants clash, spit, or grate? Do plosives (p, b, t, d), fricatives (f, v, s, z), and hard gutturals (k, g) cluster together? Does the passage feel effortful or uncomfortable to say? If the sound creates resistance or discomfort, cacophony is likely present. Ask then: does the sound match the content? Effective cacophony is appropriate cacophony." },
      { question: "What are the most famous examples of cacophony in Shakespeare?", answer: "'The crows and choughs that wing the midway air / Show scarce so gross as beetles' (King Lear, Act 4) uses the harsh, scraping sounds of 'crows', 'choughs', 'gross' to make the scene feel desolate and unpleasant. Macbeth's 'out, out brief candle!' uses explosive plosives to convey fury and extinguishment. The murder scenes in Macbeth consistently use cacophonous sound patterns — harsh consonants and jagged rhythm — to make violence felt as well as heard." },
      { question: "How do you analyse cacophony in an A-Level essay?", answer: "Identify the specific sounds creating the effect (the plosives, fricatives, hard consonants), describe the acoustic impression they create, and then connect it to meaning. The key question is always: why does the sound feel the way it feels here, and how does that feeling serve the poem's or passage's purpose? Avoid vague claims like 'it sounds harsh' — be specific about which sounds, how they interact, and what emotion or idea the harshness enacts." }
    ]
  },
  {
    id: "catachresis",
    name: "Catachresis",
    alsoKnownAs: "Strained Metaphor",
    pronunciation: "kat-uh-kree-sis",
    definition: "The borrowing of a word from one thing to express another that lacks its own proper term, or the bold use of a strained metaphor. Peacham notes this figure is 'an abuse of a Trope' yet oft employed for necessity or for striking effect.",
    etymology: "Greek: katachresthai (to misuse)",
    example: "I will speak daggers to her, but use none.",
    exampleSource: "Hamlet, Act 3, Scene 2",
    additionalExamples: [
      { text: "To take arms against a sea of troubles.", source: "Hamlet, Act 3, Scene 1" },
      { text: "O, what a rogue and peasant slave am I!", source: "Hamlet, Act 2, Scene 2" },
      { text: "Blind mouths! that scarce themselves know how to hold A sheep-hook.", source: "Milton, Lycidas" },
      { text: "And the blind walls were full of chinks and holes.", source: "Spenser, The Faerie Queene" },
      { text: "The voice of your eyes is deeper than all roses.", source: "E.E. Cummings, somewhere i have never travelled (1952)" },
      { text: "I'm going to murder this cheeseburger.", source: "Modern American Slang (1990s-present)" },
      { text: "The leg of the table was broken.", source: "Common English Usage (applying body parts to furniture)" },
      { text: "You can cut the tension with a knife.", source: "Modern Idiom (1960s-present)" },
      { text: "The face of the mountain stared down at them.", source: "Nature Documentary Narration Style (Modern Usage)" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among abuses of tropes" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "catacosmesis",
    name: "Catacosmesis",
    pronunciation: "kat-uh-koz-mee-sis",
    definition: "Ordering words from greatest to least in importance or dignity. Peacham places this among figures of order, noting it serveth when the speaker arrangeth his matter descending from the highest to the lowest degree, as from king to subject, from heaven to earth.",
    etymology: "Greek: kata (down) + kosmesis (ordering)",
    example: "Although the last, not least.",
    exampleSource: "King Lear, Act 1, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "Kings, princes, lords, and knights.", source: "Classical Rhetoric" },
      { text: "The emperor, the king, the duke, the count.", source: "Medieval Usage" },
      { text: "God, angels, man, and beast.", source: "Milton, Paradise Lost" },
      { text: "Heaven, earth, sea, and all that in them is.", source: "Exodus 20:11 (KJV)" },
      { text: "The President, the Cabinet, the Congress, the people.", source: "American Political Rhetoric (Modern Usage)" },
      { text: "CEOs, managers, employees, interns.", source: "Corporate Hierarchy Description (Modern Business)" },
      { text: "Galaxy, solar system, planet, continent, country, city, street.", source: "Carl Sagan, Cosmos (1980)" },
      { text: "Avengers, S.H.I.E.L.D., local heroes, concerned citizens.", source: "Marvel Cinematic Universe (2012-present)" },
      { text: "The Force, the Jedi Council, the Knights, the Padawans.", source: "Star Wars Franchise (1977-present)" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of order and arrangement" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is catacosmesis?", answer: "Catacosmesis (from Greek: kata, down + kosmesis, ordering) is the arrangement of items in descending order — from the greatest to the least, from the most important to the least significant. Peacham placed it among figures of order, noting 'it serveth when the speaker arrangeth his matter descending from the highest to the lowest degree, as from king to subject, from heaven to earth.'" },
      { question: "How is catacosmesis different from climax?", answer: "Climax (or gradatio) arranges items in ascending order — building from the least to the greatest. Catacosmesis does the reverse: it descends from the greatest to the least. Both are figures of ordered arrangement, but the direction and emotional effect differ. Climax builds anticipation and leads to a peak; catacosmesis establishes hierarchy from the top down, conveying authority, comprehensiveness, or the natural order of rank." },
      { question: "When would a writer choose descending order?", answer: "A descending order signals hierarchy and comprehensiveness — it says 'I have considered everything from the highest to the lowest.' It also creates a sense of completeness: by beginning at the top and working down, the speaker implies that nothing has been omitted. Royal proclamations, biblical inventories, and official decrees often use catacosmesis to establish the scope of authority — 'the Emperor, the King, the Duke, the Count.'" },
      { question: "What is the most famous example of catacosmesis in Shakespeare?", answer: "'Although the last, not least' (King Lear, Act 1, Scene 1) is a neat self-referential use of catacosmesis — Lear acknowledges he has been proceeding in descending order and addresses his youngest daughter last, but reassures her she is not least in affection. The entire opening scene, with its division of the kingdom among three daughters in order of precedence, employs catacosmesis as a structural principle." },
      { question: "How do you identify catacosmesis in a text?", answer: "Look for a sequence of items that runs from the highest rank, importance, or size to the lowest — the reverse of climax. The sequence should feel like a deliberate descent rather than a random list. Ask: is there an implied hierarchy being observed? Does the arrangement proceed from the most important or exalted to the least? If so, and if the order feels purposeful rather than accidental, catacosmesis is at work." }
    ]
  },
  {
    id: "cataplexis",
    name: "Cataplexis",
    alsoKnownAs: "Threatening",
    pronunciation: "kat-uh-plek-sis",
    definition: "Threatening punishment or vengeance to come. Peacham places this among figures of vehement affection, noting it serveth when the speaker, moved by anger or righteous indignation, threateneth terrible things against his adversary, striking fear into the hearts of evildoers.",
    etymology: "Greek: kataplexis (amazement/striking down)",
    example: "I will have such revenges on you both, That all the world shall—I will do such things—What they are, yet I know not.",
    exampleSource: "King Lear, Act 2, Scene 4",
    additionalExamples: [
      { text: "The time will come when you shall know my fury!", source: "Richard III, Act 1, Scene 3" },
      { text: "By heaven, I'll make a ghost of him that lets me!", source: "Hamlet, Act 1, Scene 4" },
      { text: "Vengeance is mine; I will repay, saith the Lord.", source: "Romans 12:19 (KJV)" },
      { text: "If once I find thee ranging, Dian's temple is not safe!", source: "Othello, Act 3, Scene 3" },
      { text: "I will find you, and I will kill you.", source: "Bryan Mills, Taken (2008)" },
      { text: "Winter is coming.", source: "House Stark, Game of Thrones (2011)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of threatening and warning" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "categoria",
    name: "Categoria",
    alsoKnownAs: "Open Accusation",
    pronunciation: "kat-eh-gor-ee-uh",
    definition: "An open accusation or charge against someone. Peacham notes this figure serveth when we directly accuse and charge another with their faults and crimes, speaking plainly and openly without disguise, that the truth of their wickedness may be manifest to all.",
    etymology: "Greek: kategoria (accusation)",
    example: "Thou art a villain! A damned villain!",
    exampleSource: "Othello, Act 5, Scene 2",
    additionalExamples: [
      { text: "False face must hide what the false heart doth know.", source: "Macbeth, Act 1, Scene 7" },
      { text: "Thou liest, thou shag-hair'd villain!", source: "Macbeth, Act 4, Scene 2" },
      { text: "Woe unto you, scribes and Pharisees, hypocrites!", source: "Matthew 23:27 (KJV)" },
      { text: "How long, O Catiline, wilt thou abuse our patience?", source: "Cicero, First Catilinarian Oration" },
      { text: "You can't handle the truth!", source: "Colonel Jessup, A Few Good Men (1992)" },
      { text: "You are a coward and a traitor.", source: "Common Dramatic Accusation (Film/TV)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of accusation" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "characterismus",
    name: "Characterismus",
    pronunciation: "ka-rak-ter-iz-mus",
    definition: "Description of the body or mind of a person. Peacham places this among the figures of description, noting it serveth to set forth the nature, manners, and qualities of a person so vividly that the hearer may perceive them as if present before his eyes.",
    etymology: "Greek: charakterismos (characterization)",
    example: "She is the fairies' midwife, and she comes In shape no bigger than an agate-stone...",
    exampleSource: "Romeo and Juliet, Act 1, Scene 4 (Queen Mab speech)",
    additionalExamples: [
      { text: "A was a man, take him for all in all, I shall not look upon his like again.", source: "Hamlet, Act 1, Scene 2" },
      { text: "His eyes were grey as glass, and so his cheeks.", source: "Spenser, The Faerie Queene" },
      { text: "Her hair was black as jet, her teeth as white as ivory.", source: "Renaissance Poetry" },
      { text: "Age cannot wither her, nor custom stale Her infinite variety.", source: "Antony and Cleopatra, Act 2, Scene 2" },
      { text: "He was a man of few words, fewer smiles, and no tolerance for fools.", source: "Clint Eastwood Character Archetype (Western Films, 1960s-present)" },
      { text: "Small in stature, big in heart, fierce in spirit.", source: "Tyrion Lannister Description, Game of Thrones (2011)" },
      { text: "He had the calculating mind of a chess master and the cold eyes of a predator.", source: "Breaking Bad, Character Descriptions (2008-2013)" },
      { text: "A genius, billionaire, playboy, philanthropist.", source: "Tony Stark, The Avengers (2012)" },
      { text: "Eccentric, brilliant, obsessive, and utterly without social graces.", source: "Sherlock Holmes Description, BBC Sherlock (2010)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of description" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "chiasmus",
    name: "Chiasmus",
    alsoKnownAs: "Reverse Parallelism (ABBA Pattern)",
    pronunciation: "ky-az-muhs",
    definition: "Two corresponding pairs arranged not in parallels (a-b-a-b) but in inverted order (a-b-b-a). Peacham discusses this reversal of order as a form of elegant symmetry, wherein the crossing of words creates a memorable and pleasing balance.",
    etymology: "Greek: from the letter chi (X)",
    example: "Fair is foul, and foul is fair.",
    exampleSource: "Macbeth, Act 1, Scene 1",
    additionalExamples: [
      { text: "I wasted time, and now doth time waste me.", source: "Richard II, Act 5, Scene 5" },
      { text: "Who dotes, yet doubts; suspects, yet strongly loves.", source: "Othello, Act 3, Scene 3" },
      { text: "Mankind must putrefy, and then my work Goes on the better.", source: "Milton, Paradise Lost" },
      { text: "The first shall be last, and the last shall be first.", source: "Matthew 20:16 (KJV)" },
      { text: "Ask not what your country can do for you—ask what you can do for your country.", source: "John F. Kennedy, Inaugural Address (1961)" },
      { text: "It's not the size of the dog in the fight, it's the size of the fight in the dog.", source: "Mark Twain (popularized 1950s-present)" },
      { text: "When the going gets tough, the tough get going.", source: "Joseph P. Kennedy (popularized 1960s)" },
      { text: "You forget what you want to remember, and you remember what you want to forget.", source: "Cormac McCarthy, The Road (2006)" },
      { text: "In America, you can always find a party. In Soviet Russia, party always finds you.", source: "Yakov Smirnoff, Comedy Routine (1980s)" },
      { text: "She loved me for the dangers I had passed, And I loved her that she did pity them", source: "Othello, Act 1, Scene 3" },
      { text: "Beauty is truth, truth beauty — that is all / Ye know on earth, and all ye need to know.", source: "John Keats, Ode on a Grecian Urn (1820)" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Related to 'Antimetabole'" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Counterchange'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Welch, John W. Chiasmus in Antiquity (1981)"
    ],
    faqs: [
      { question: "What is chiasmus?", answer: "Chiasmus (from the Greek letter chi, X) is the reversal of grammatical or logical structure across two parallel clauses: A-B then B'-A'. 'She went in hope, in despair she returned' reverses the grammatical order. 'The first shall be last, and the last shall be first' (Matthew) reverses the conceptual order. Peacham related it to antimetabole but chiasmus focuses on structural reversal rather than the repetition of specific words." },
      { question: "What is the difference between chiasmus and antimetabole?", answer: "Antimetabole repeats the exact same words in reverse order (A-B → B-A): 'I wasted time, and now doth time waste me.' Chiasmus reverses the grammatical or conceptual structure without necessarily repeating the same words (A-B → B'-A'): 'Beauty is truth, truth beauty' (Keats). The two figures overlap significantly. If the same words recur in reverse order, it is antimetabole; if only the structure is reversed, it is chiasmus. Many examples qualify as both." },
      { question: "What are the most famous examples of chiasmus in English literature?", answer: "'In the beginning was the Word, and the Word was with God' (John 1:1) is chiastic: Word-God is reversed to God-Word. 'Ask not what your country can do for you — ask what you can do for your country' (JFK) is the modern masterpiece. 'Beauty is truth, truth beauty' (Keats, Ode on a Grecian Urn) uses the ABBA pattern to suggest an identity between the two concepts: they are the same thing viewed from different angles." },
      { question: "Why is chiasmus so effective?", answer: "The crossing structure creates a sense of balance and completeness — the figure feels as though it has resolved itself, arrived at a logical destination. It also creates memorability: the reversed structure is unusual enough to lodge in the mind. In argument, it can suggest that two things are equivalent or complementary, creating an impression of philosophical depth. JFK's chiasmus reframes the relationship between citizen and state in a single, symmetrical sentence." },
      { question: "How do you identify chiasmus in an unseen text?", answer: "Look for two clauses or phrases that mirror each other's structure but with the elements in reversed order. Draw out the grammatical or conceptual skeleton: if it reads A-B in the first clause and B-A (or B'-A') in the second, chiasmus is present. In poetry, look for inverted repetitions of images or ideas across stanzas. The X-shaped crossing may be as short as four words or span entire paragraphs." }
    ]
  },
  {
    id: "chorographia",
    name: "Chorographia",
    pronunciation: "kor-uh-graf-ee-uh",
    definition: "Description of a nation, region, or group of people. Peacham places this among the figures of description alongside Topographia, noting it serveth to describe the nature, customs, and character of a people or country, moving the hearer to admiration or contempt.",
    etymology: "Greek: chora (land) + graphein (to write)",
    example: "This blessed plot, this earth, this realm, this England, This nurse, this teeming womb of royal kings...",
    exampleSource: "Richard II, Act 2, Scene 1 (John of Gaunt's speech on England)",
    additionalExamples: [
      { text: "This England never did, nor never shall, Lie at the proud foot of a conqueror.", source: "King John, Act 5, Scene 7" },
      { text: "The Englishman will give his vote freely, and the Frenchman will obey his king.", source: "Henry V, Act 4, Scene 1" },
      { text: "The barbarous Scythian, Or he that makes his generation messes To gorge his appetite.", source: "King Lear, Act 1, Scene 1" },
      { text: "Can this cockpit hold The vasty fields of France?", source: "Henry V, Prologue" },
      { text: "The American Dream: that anyone, through hard work and determination, can achieve success.", source: "American Cultural Concept (20th Century)" },
      { text: "The North remembers.", source: "Game of Thrones (2011-2019)" },
      { text: "Wakanda forever! A nation hidden, technologically advanced, proud and unconquered.", source: "Black Panther (2018)" },
      { text: "Texas: wide open spaces, fierce independence, and a pride as big as the state itself.", source: "American Regional Description (Modern)" },
      { text: "Japan: ancient traditions meeting cutting-edge technology, honor and innovation intertwined.", source: "Travel Documentary Style (Modern)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of description with Topographia" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is chorographia?", answer: "Chorographia (from Greek: chora, land + graphein, to write) is the rhetorical description of a nation, region, or people — their character, customs, and qualities as a collective. Peacham placed it alongside topographia among the figures of description, noting it 'serveth to describe the nature, customs, and character of a people or country, moving the hearer to admiration or contempt.'" },
      { question: "What is the most famous example of chorographia in Shakespeare?", answer: "John of Gaunt's speech in Richard II ('This blessed plot, this earth, this realm, this England...') is chorographia at its most celebrated. Shakespeare does not just describe England geographically — he describes the English national character, the island's history, and its moral stature. The speech is a lament as much as a celebration: the description of what England is serves as an accusation of what Richard II has made it." },
      { question: "What is the difference between chorographia and topographia?", answer: "Topographia describes a specific place — a landscape, a city, a room — in vivid physical detail. Chorographia describes a nation or people, focusing on collective character, customs, and identity rather than physical geography alone. John of Gaunt's speech includes physical imagery ('sceptr'd isle', 'silver sea') but is primarily chorographia because its central subject is the English people and their national character." },
      { question: "How is chorographia used in political rhetoric?", answer: "Chorographia is one of the most powerful tools in nationalist and political rhetoric. Describing a people's character — their resilience, their ingenuity, their honour or degradation — both reflects and shapes how they understand themselves. Churchill's wartime speeches used chorographia extensively to define 'the British character' under pressure. The figure works by inviting the audience to identify with the portrait being painted." },
      { question: "How do you identify chorographia in a text?", answer: "Look for passages that describe a nation or people as a collective entity with characteristic qualities — courage, cruelty, hospitality, pride. The description typically goes beyond physical geography to address habits, values, and national identity. Ask: is the writer characterising a group as much as a place? Is national or ethnic character being attributed? If the description is of collective human qualities rather than physical landscape, it is chorographia." }
    ]
  },
  {
    id: "chronographia",
    name: "Chronographia",
    pronunciation: "kron-oh-graf-ee-uh",
    definition: "Vivid description of a specific time, season, or period. Peacham places this among the figures of description, noting it serveth to paint before the hearer's imagination a particular time—whether morning, evening, winter, or summer—with such liveliness that they may feel themselves present in that moment.",
    etymology: "Greek: chronos (time) + graphein (to write)",
    example: "The grey-eyed morn smiles on the frowning night...",
    exampleSource: "Romeo and Juliet, Act 2, Scene 3",
    additionalExamples: [
      { text: "The iron tongue of midnight hath told twelve.", source: "A Midsummer Night's Dream, Act 5, Scene 1" },
      { text: "Now is the winter of our discontent Made glorious summer.", source: "Richard III, Act 1, Scene 1" },
      { text: "When icicles hang by the wall And Dick the shepherd blows his nail.", source: "Love's Labour's Lost, Act 5, Scene 2" },
      { text: "The morning comes, and thick darkness is upon the face of the deep.", source: "Genesis 1:2 (KJV)" },
      { text: "It was a bright cold day in April, and the clocks were striking thirteen.", source: "George Orwell, Nineteen Eighty-Four (1949, influential 1950s-present)" },
      { text: "The summer of 1969: when mankind first walked on the moon.", source: "Apollo 11 Documentary Style (Modern)" },
      { text: "It was the best of times, it was the worst of times... the spring of hope, the winter of despair.", source: "Referenced in Modern Political Commentary" },
      { text: "The 1980s: neon lights, synthesizers, and the Cold War's twilight.", source: "Stranger Things Era Description (2016)" },
      { text: "In the dying days of the Republic, as democracy crumbled...", source: "Star Wars: Revenge of the Sith (2005)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of description" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is chronographia?", answer: "Chronographia (from Greek: chronos, time + graphein, to write) is the vivid description of a specific time, season, or period — morning, evening, winter, summer, a historical era — to create atmosphere and meaning. Peacham placed it among the figures of description, noting it serves 'to paint before the hearer's imagination a particular time with such liveliness that they may feel themselves present.' 'Now is the winter of our discontent' (Richard III) describes a season to describe a political mood." },
      { question: "What is the most famous example of chronographia in Shakespeare?", answer: "'The grey-eyed morn smiles on the frowning night, Chequering the eastern clouds with streaks of light' (Romeo and Juliet, Act 2, Scene 3) describes dawn with sensory precision — colour, mood, movement. It does more than set a scene: the smiling morning and frowning night mirror the play's movement from hope to disaster. 'Now is the winter of our discontent Made glorious summer by this sun of York' (Richard III, Act 1) uses chronographia as ironic political metaphor." },
      { question: "How is chronographia different from setting?", answer: "Setting is a narrative element — the time and place of the action. Chronographia is a rhetorical figure — the deliberate, vivid description of time to create a specific emotional or thematic effect. A chronographia is always doing more than locating the action in time: it uses the specific qualities of the time — its light, its mood, its associations — to communicate something about the human situation being described. Ask: is the time description doing emotional or thematic work?" },
      { question: "Can chronographia describe historical eras as well as times of day?", answer: "Yes — chronographia extends from the hour of day to the year, the decade, or the historical epoch. 'It was a bright cold day in April, and the clocks were striking thirteen' (Orwell, Nineteen Eighty-Four) describes not just a morning but the era of totalitarianism through its distorted detail. 'In the dying days of the Republic, as democracy crumbled' describes a historical moment with emotional weight. The principle is the same: specific temporal description creates emotional and thematic atmosphere." },
      { question: "How do you analyse chronographia in an exam?", answer: "Identify the specific temporal detail and describe the atmosphere it creates. Then ask why the writer has described this time in these terms. What does the choice of season, time of day, or era communicate about the human situation? In Romeo and Juliet, the grey-eyed morning is gentle and hopeful — the chronographia sets an emotional register before the scene's content begins. The time description is not decorative; it is the first statement of the scene's mood." }
    ]
  },
  {
    id: "circumlocution",
    name: "Circumlocution (Periphrasis)",
    alsoKnownAs: "Talking Around",
    pronunciation: "sir-kum-loh-kyoo-shun",
    definition: "Talking around a subject; using more words than necessary to express an idea. Peacham terms this 'Periphrasis' and notes it serveth either to avoid speaking the thing plainly, to amplify by many words what might be said in few, or to beautify plain speech with ornament.",
    etymology: "Latin: circum (around) + loqui (to speak)",
    example: "The moist star upon whose influence Neptune's empire stands.",
    exampleSource: "Hamlet, Act 1, Scene 1",
    additionalExamples: [
      { text: "That orbed continent the fire That severs day from night.", source: "Twelfth Night, Act 5, Scene 1" },
      { text: "The undiscovered country from whose bourn No traveller returns.", source: "Hamlet, Act 3, Scene 1" },
      { text: "What you would highly, That would you holily.", source: "Macbeth, Act 1, Scene 5" },
      { text: "He that is in battle slain Can never rise to fight again.", source: "Butler, Hudibras" },
      { text: "He's no longer with us. He's passed on. He's gone to a better place.", source: "Common Euphemism for Death (Modern Usage)" },
      { text: "I'm between jobs at the moment.", source: "Modern Euphemism for Unemployment" },
      { text: "We need to rightsize our workforce going forward.", source: "Corporate Euphemism for Layoffs (1990s-present)" },
      { text: "The facility where individuals are processed for correctional purposes.", source: "Bureaucratic Euphemism for Prison (Modern)" },
      { text: "I find your lack of faith disturbing.", source: "Darth Vader, Star Wars: A New Hope (1977)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed as 'Periphrasis' among tropes" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "climax",
    name: "Climax (Gradatio)",
    alsoKnownAs: "Building to a Peak",
    pronunciation: "kly-maks",
    definition: "An arrangement of words, phrases, or clauses in an order of ascending importance, like a ladder. Peacham terms this 'Gradatio' and notes it serveth when the orator proceedeth by degrees from the lesser to the greater, each step building upon the last until the argument attaineth its highest point and greatest force.",
    etymology: "Greek: klimax (ladder)",
    example: "My conscience hath a thousand several tongues, And every tongue brings in a several tale, And every tale condemns me for a villain.",
    exampleSource: "Richard III, Act 5, Scene 3",
    additionalExamples: [
      { text: "Tribulation, and patience, and experience, and hope.", source: "Romans 5:3-4 (KJV)" },
      { text: "Who loses and who wins; who's in, who's out.", source: "King Lear, Act 5, Scene 3" },
      { text: "Labour and care and fever of the world.", source: "Milton, Paradise Lost" },
      { text: "First the blade, then the ear, after that the full corn in the ear.", source: "Mark 4:28 (KJV)" },
      { text: "First they ignore you, then they ridicule you, then they fight you, and then you win.", source: "Misattributed to Gandhi (Popular Modern Quote)" },
      { text: "I came, I saw, I conquered... I am Iron Man.", source: "Tony Stark, Iron Man (2008)" },
      { text: "Good, better, best. Never let it rest. Till your good is better and your better is best.", source: "Tim Duncan (attributed, 2000s)" },
      { text: "Interested, intrigued, invested, obsessed.", source: "Modern Marketing Pattern (2010s)" },
      { text: "From crawling to walking to running to flying.", source: "Inspirational Speech Pattern (Modern Motivational Speaking)" },
      { text: "Tribulation worketh patience; and patience, experience; and experience, hope.", source: "Romans 5:3-4 (KJV)" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed as 'Gradatio' among figures of amplification" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ],
    faqs: [
      { question: "What is climax as a rhetorical figure?", answer: "Climax (also called Gradatio by Peacham) is the arrangement of words, phrases, or arguments in ascending order of importance — each step building on the previous one until the sequence reaches its highest, most powerful point. Think of it as a rhetorical ladder: 'Tribulation worketh patience; and patience, experience; and experience, hope' (Romans 5:3-4). Each element is greater than the last." },
      { question: "What is the difference between climax and a simple list?", answer: "A list enumerates items without implying a hierarchy. Climax arranges its items deliberately in ascending order so that each one is more important, intense, or dramatic than the one before. 'Blood, toil, tears and sweat' (Churchill) is not merely a list — each item escalates the sacrifice being demanded. Removing or reordering any element would weaken the cumulative effect." },
      { question: "What is the difference between climax and anticlimax?", answer: "Climax builds to a powerful conclusion. Anticlimax (or bathos) deliberately descends from the elevated to the trivial, often for comic or ironic effect — 'For God, for country, and for Coca-Cola.' In GCSE analysis, it is worth asking whether a seeming climax actually undermines itself at the final step, which would suggest the writer is using irony." },
      { question: "How do you identify climax in a text?", answer: "Look for a sequence of three or more items, phrases, or clauses where each one feels more intense, important, or extreme than the previous. The sequence should have a clear direction of travel — upward in power, scale, or emotional weight. If the items are roughly equal in weight, it is more likely asyndeton or a list. If each item genuinely exceeds the last, it is climax." },
      { question: "How is climax used in Macbeth?", answer: "In Richard III, 'My conscience hath a thousand several tongues, / And every tongue brings in a several tale, / And every tale condemns me for a villain' builds relentlessly: many tongues — many tales — the final word 'villain' arrives as an inevitable verdict. The structure enacts the character's psychological collapse, each level of guilt feeding the next until there is no escape." }
    ]
  },
  {
    id: "commoratio",
    name: "Commoratio",
    alsoKnownAs: "Dwelling on a Point",
    pronunciation: "kom-uh-rah-she-oh",
    definition: "Dwelling on a point by repeating it in different words. Peacham notes this figure serveth when the orator lingereth upon a single point of great weight, expressing it again and again in diverse terms to fix it firmly in the hearer's mind and stir their affections.",
    etymology: "Latin: commorari (to linger)",
    example: "Tomorrow, and tomorrow, and tomorrow, creeps in this petty pace from day to day, to the last syllable of recorded time.",
    exampleSource: "Macbeth, Act 5, Scene 5 (Shakespeare)",
    additionalExamples: [
      { text: "O, she is fallen Into a pit of ink, that the wide sea Hath drops too few to wash her clean again.", source: "Much Ado About Nothing, Act 4, Scene 1" },
      { text: "He is dead; he is nothing; he is utterly overthrown.", source: "Classical Rhetoric" },
      { text: "He was my friend, faithful and just to me.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "I am hurt; I am slain; I am killed.", source: "Medieval Drama" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of amplification through dwelling" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is commoratio?", answer: "Commoratio (from Latin: to linger) is the rhetorical figure of dwelling on a single point by repeating it in different words, returning to the same idea from multiple angles. Peacham noted it 'serveth when the orator lingereth upon a single point of great weight, expressing it again and again in diverse terms to fix it firmly in the hearer's mind.' It is the figure of insistence — the speaker will not move on until the point has landed." },
      { question: "What is the difference between commoratio and repetition?", answer: "Simple repetition returns to the same words. Commoratio returns to the same idea but expresses it differently each time — varying the vocabulary and phrasing while keeping the underlying point constant. This gives it greater force than bare repetition: the idea is not just stated again, it is approached from multiple angles, each time reinforcing the central point more deeply." },
      { question: "What is the most famous example of commoratio in Shakespeare?", answer: "'Tomorrow, and tomorrow, and tomorrow, creeps in this petty pace from day to day, to the last syllable of recorded time' (Macbeth, Act 5) is commoratio at its most devastating. The single idea — time is meaningless and endless — is returned to again and again in different formulations. Macbeth is trapped in the figure itself: he cannot move forward, just as time cannot stop." },
      { question: "Why do speakers use commoratio?", answer: "Commoratio is used when a point is so important — or so difficult for the audience to absorb — that it cannot be stated once and abandoned. By returning to it in different words, the speaker gives the audience multiple opportunities to grasp and feel the weight of the idea. In persuasion, it also creates the impression that the idea is inexhaustible: there is always more to say about it, reinforcing its importance." },
      { question: "How do you identify commoratio in a text?", answer: "Look for a passage that keeps returning to the same central idea without advancing beyond it. The content does not develop or build as in climax — it circles. Each sentence says roughly the same thing in different words. The effect should feel like insistence or dwelling rather than progression. If the passage would lose its force by halving its length, that is often a sign that commoratio's repetition is doing significant emotional work." }
    ]
  },
  {
    id: "compar",
    name: "Compar (Isocolon)",
    alsoKnownAs: "Balanced Sentences",
    pronunciation: "kom-par",
    definition: "Balanced clauses or sentences of equal length, also known as Isocolon. Peacham places this among figures of sentence structure, noting it serveth when members of a period are of like length and measure, creating a pleasing symmetry that delighteth the ear and fixeth the matter in memory.",
    etymology: "Latin: compar (equal)",
    example: "Was ever woman in this humor wooed? Was ever woman in this humor won?",
    exampleSource: "Richard III, Act 1, Scene 2",
    additionalExamples: [
      { text: "He hath honoured me of late; and I have bought Golden opinions from all sorts of people.", source: "Macbeth, Act 1, Scene 7" },
      { text: "Veni, vidi, vici.", source: "Julius Caesar" },
      { text: "I came, I saw, I conquered.", source: "Julius Caesar (Translated)" },
      { text: "Easy come, easy go.", source: "Traditional Proverb" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of sentence structure with Isocolon" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "conduplicatio",
    name: "Conduplicatio",
    alsoKnownAs: "Emphatic Repetition",
    pronunciation: "kon-doo-pluh-kay-she-oh",
    definition: "Repetition of a key word over successive phrases for emphasis and amplification. Peacham places this among figures of repetition, noting it serveth to express vehemence of affection when the speaker repeateth the same word in divers places of his speech, thereby impressing the matter more deeply upon the hearer's mind.",
    etymology: "Latin: conduplicare (to double)",
    example: "To die, to sleep; to sleep, perchance to dream.",
    exampleSource: "Hamlet, Act 3, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "Grief fills the room up of my absent child, Lies in his bed, walks up and down with me.", source: "King John, Act 3, Scene 4" },
      { text: "O villain, villain, smiling damned villain!", source: "Hamlet, Act 1, Scene 5" },
      { text: "O judgment! thou art fled to brutish beasts, And men have lost their reason.", source: "Julius Caesar, Act 3, Scene 2" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of repetition for vehemence" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ],
    faqs: [
      { question: "What is conduplicatio?", answer: "Conduplicatio (from Latin: to double) is the repetition of a key word at the start of successive phrases or clauses to create emphasis and amplification. Peacham noted it 'serveth to express vehemence of affection when the speaker repeateth the same word in divers places.' It resembles anaphora but is more narrowly focused on doubling a specific emotive word rather than any opening phrase." },
      { question: "What is the difference between conduplicatio and anaphora?", answer: "Anaphora repeats any word or phrase at the beginning of successive clauses — the repetition creates rhythm and structure. Conduplicatio specifically doubles a key emotive or thematic word — often a word from the previous clause — to create intensification. In 'To die, to sleep; to sleep, perchance to dream' (Hamlet), 'sleep' is carried forward and doubled, making it the pivot of the thought, not merely a structural anchor." },
      { question: "How is conduplicatio used in Hamlet?", answer: "'To die, to sleep; to sleep, perchance to dream' is the clearest example. 'Sleep' is introduced then immediately doubled — the second instance shifts its meaning from the innocent sleep of death to the troubling possibility of dreams. The repetition performs the thought process: Hamlet catches the word mid-flight and examines it more closely. It is conduplicatio used to enact philosophical uncertainty." },
      { question: "Why does conduplicatio create such intensity?", answer: "Repetition of a charged word forces the listener to dwell on it rather than moving past it. The first instance introduces the word; the second says: this word matters, stay with it. When Shakespeare writes 'O villain, villain, smiling damned villain!' (Hamlet), the triple doubling of 'villain' creates almost physical revulsion — each repetition adds another layer of condemnation." },
      { question: "How do you identify conduplicatio in a text?", answer: "Look for a key word that appears at or near the end of one clause and then again at or near the start of the next — as if the speaker has seized on it and amplified it. The distinguishing feature is that the doubled word carries emotional weight: it is being emphasised, not merely repeated for rhythm. If the repeated word feels like the emotional centre of the passage, it is conduplicatio." }
    ]
  },
  {
    id: "consonance",
    name: "Consonance",
    pronunciation: "kon-suh-nuhns",
    definition: "Repetition of consonant sounds within or at the end of words. Peacham discusses such sound-based figures under the heading of Paromoeon, noting how the repetition of like sounds delighteth the ear and bindeth words together in pleasing harmony.",
    etymology: "Latin: consonare (to sound together)",
    example: "Season of mists and mellow fruitfulness, close bosom-friend of the maturing sun.",
    exampleSource: "To Autumn, John Keats (1820)",
    additionalExamples: [
      { text: "And high o'er head the wayward swallow strings.", source: "Keats, To Autumn" },
      { text: "All the live murmur of a summer's day.", source: "Matthew Arnold, The Scholar-Gipsy" },
      { text: "The silken, sad, uncertain rustling.", source: "Poe, The Raven" },
      { text: "Struts and frets his hour upon the stage.", source: "Macbeth, Act 5, Scene 5" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to Paromoeon under figures of sound" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is consonance in rhetoric?", answer: "Consonance is the repetition of consonant sounds — particularly at the ends of words or within words — to create musical texture and cohesion. Peacham discussed it under the heading of Paromoeon (repetition of like sounds), noting how the repetition 'delighteth the ear and bindeth words together in pleasing harmony.' Keats's 'Season of mists and mellow fruitfulness' uses the soft m and f sounds of consonance to create a warm, ripening texture." },
      { question: "What is the difference between consonance and alliteration?", answer: "Alliteration is the repetition of consonant sounds specifically at the beginnings of words: 'Peter Piper picked a peck.' Consonance is the repetition of consonant sounds anywhere in words — beginnings, middles, or ends — and is particularly associated with word endings: 'pitter-patter', 'struts and frets', 'mellow fruitfulness' (the repeated l sounds). Consonance includes alliteration but extends beyond it." },
      { question: "What is the difference between consonance and assonance?", answer: "Assonance is the repetition of vowel sounds: 'The rain in Spain stays mainly in the plain.' Consonance is the repetition of consonant sounds. In practice, the most musically rich poetry uses both simultaneously, weaving vowel and consonant repetition into a texture that is distinct from rhyme but equally controlled. Many of the most celebrated lines in English poetry achieve their music through assonance and consonance working together." },
      { question: "How does consonance work in Macbeth?", answer: "'Struts and frets his hour upon the stage' (Macbeth, Act 5, Scene 5) uses the str/fr cluster and the repeated t sounds to create a strident, brittle effect — the repeated sharp consonants enact the mechanical emptiness the line is describing. The consonance performs the content: life's strutting and fretting is as hollow and percussive as the sounds of those words. When consonance matches content this closely, it is called phonaesthesia or sound symbolism." },
      { question: "How do you write about consonance in a poetry essay?", answer: "Identify the specific repeated consonant sounds and describe their acoustic quality — are they soft and liquid (l, m, n), hard and percussive (t, d, p, b), sharp and hissing (s, z), or rough and guttural (g, k)? Connect this quality to the meaning of the passage. Avoid vague claims like 'the c sounds create a harsh effect' — be specific: these plosives create a short, percussive rhythm that matches the subject's abruptness. The sound must serve the sense." }
    ]
  },
  // D
  {
    id: "dehortatio",
    name: "Dehortatio",
    alsoKnownAs: "Discouragement",
    pronunciation: "dee-hor-tay-she-oh",
    definition: "Dissuasion; advice against doing something. Peacham places this among figures of counsel, noting it is the contrary of Exhortatio and serveth when we dissuade or counsel against some action, warning of dangers or ill consequences that may follow.",
    etymology: "Latin: dehortari (to dissuade)",
    example: "Neither a borrower nor a lender be.",
    exampleSource: "Hamlet, Act 1, Scene 3",
    additionalExamples: [
      { text: "Beware Of entrance to a quarrel.", source: "Hamlet, Act 1, Scene 3" },
      { text: "Take heed of yonder dog! Look, when he fawns, he bites.", source: "Richard III, Act 3, Scene 1" },
      { text: "Touch not; taste not; handle not.", source: "Colossians 2:21 (KJV)" },
      { text: "Trust not a horse's heel, nor a dog's tooth.", source: "King Lear, Act 3, Scene 6" }
    ],
    category: "Ethos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of counsel as contrary to Exhortatio" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "dendrographia",
    name: "Dendrographia",
    pronunciation: "den-droh-graf-ee-uh",
    definition: "A vivid description of a tree, evoking its appearance, character, or atmosphere. Peacham treats this among the figures of description, noting how such particular descriptions of natural things serve to paint a lively picture in the mind's eye of the hearer.",
    etymology: "Greek: dendron (tree) + graphein (to write)",
    example: "The murmuring pines and the hemlocks, Bearded with moss, and in garments green, indistinct in the twilight.",
    exampleSource: "Longfellow, Evangeline",
    additionalExamples: [
      { text: "There is a willow grows aslant a brook, That shows his hoar leaves in the glassy stream.", source: "Hamlet, Act 4, Scene 7" },
      { text: "The cedar, proud and tall, With branches spreading free, A king of trees.", source: "Renaissance Poetry" },
      { text: "Of all the trees that grow so fair, Old England to adorn, Greater are none beneath the Sun, Than Oak, and Ash, and Thorn.", source: "Kipling, A Tree Song" },
      { text: "The great tree spread its gnarled branches like the arms of some ancient giant.", source: "Literary Description" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of vivid description" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is dendrographia?", answer: "Dendrographia (from Greek: dendron, tree + graphein, to write) is the vivid description of a tree — its appearance, character, atmosphere, or symbolic presence. Peacham placed it among the figures of description, noting how 'particular descriptions of natural things serve to paint a lively picture in the mind's eye of the hearer.' More than a botanical catalogue, dendrographia uses the tree as a vehicle for mood, symbol, and feeling." },
      { question: "What is the most famous example of dendrographia in English literature?", answer: "'There is a willow grows aslant a brook, / That shows his hoar leaves in the glassy stream' (Hamlet, Act 4, Scene 7) is one of Shakespeare's finest examples. The tree is described with sensory precision — its slant, its hoary leaves, their reflection — but it also carries symbolic weight: this is the tree from which Ophelia falls to her drowning. The description is beautiful and sinister simultaneously." },
      { question: "Why would a writer describe a tree in such detail?", answer: "Trees carry enormous symbolic and atmospheric weight in literature — they embody age, rootedness, seasons, death and renewal, solitude, the relationship between humanity and nature. A detailed tree description is rarely just about the tree: the weeping willow signals grief, the ancient oak signals endurance, the blasted thorn signals desolation. Dendrographia uses the specific character of a tree to set mood and communicate theme without direct statement." },
      { question: "How is dendrographia related to topographia?", answer: "Topographia is vivid description of a place; dendrographia is a specialised form focusing specifically on trees. Just as topographia uses landscape to evoke atmosphere and meaning, dendrographia uses the individual tree. The two figures are close relations — both use precise sensory description of the natural world to create an emotional or symbolic effect. In many passages, a tree description is simultaneously dendrographia and topographia." },
      { question: "How do you identify and analyse dendrographia?", answer: "Look for passages where a tree is described with unusual precision and sensory richness — where the writer lingers on the tree's appearance, texture, sound, or atmosphere. Then ask: what does this particular tree represent in the context of the work? The description is rarely neutral. Ask what the tree's qualities (ancient, twisted, bare, flowering, weeping) communicate about the surrounding scene or theme." }
    ]
  },
  {
    id: "diacope",
    name: "Diacope",
    alsoKnownAs: "Interrupted Repetition",
    pronunciation: "dy-ak-uh-pee",
    definition: "Repetition of a word or phrase with one or two intervening words. Peacham relates this to figures of repetition, noting how the insertion of words between the repeated term creates a different effect than immediate repetition, adding variety while maintaining emphasis.",
    etymology: "Greek: diakopto (to cut in two)",
    example: "Put out the light, and then put out the light.",
    exampleSource: "Othello, Act 5, Scene 2",
    additionalExamples: [
      { text: "Bond, James Bond.", source: "Ian Fleming" },
      { text: "Words, words, words.", source: "Hamlet, Act 2, Scene 2" },
      { text: "O Romeo, Romeo! wherefore art thou Romeo?", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "To be or not to be.", source: "Hamlet, Act 3, Scene 1" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of repetition with separation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "dialysis",
    name: "Dialysis",
    pronunciation: "dy-al-uh-sis",
    definition: "Setting out arguments in an 'either/or' fashion. Peacham treats this among figures of division, noting it serveth when we set forth contrary or alternative propositions, forcing the hearer to choose between the options presented.",
    etymology: "Greek: dialysis (separation)",
    example: "If we are marked to die, we are enow to do our country loss; and if to live, the fewer men, the greater share of honour.",
    exampleSource: "Henry V, Act 4, Scene 3 (Shakespeare)",
    additionalExamples: [
      { text: "Either Caesar or nothing.", source: "Classical Rhetoric" },
      { text: "To be, or not to be: that is the question.", source: "Hamlet, Act 3, Scene 1" },
      { text: "Either you die a hero, or you live long enough to see yourself become the villain.", source: "Modern Rhetoric" },
      { text: "He that is not with me is against me.", source: "Matthew 12:30 (KJV)" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of division" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" },
      { author: "Aristotle", work: "Rhetoric", year: "c. 350 BC" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "diaphora",
    name: "Diaphora",
    pronunciation: "dy-af-er-uh",
    definition: "Repetition of a common name so as to perform two logical functions: to designate an individual and to signify the qualities connoted by that name. Peacham notes this figure wherein the same word is repeated but with a difference in signification, moving from the particular to the general or vice versa.",
    etymology: "Greek: diaphora (difference)",
    example: "The fool doth think he is wise, but the wise man knows himself to be a fool.",
    exampleSource: "As You Like It, Act 5, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "When I was a child, I spake as a child, I understood as a child.", source: "1 Corinthians 13:11 (KJV) ('child' as person and as quality)" },
      { text: "Boys will be boys.", source: "Common Proverb ('boys' as individuals and as nature)" },
      { text: "War is war.", source: "Common Expression ('war' as event and as nature)" },
      { text: "A man's a man for a' that.", source: "Robert Burns ('man' as individual and as essential quality)" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of repetition with varied signification" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "diatyposis",
    name: "Diatyposis",
    pronunciation: "dy-uh-ti-poh-sis",
    definition: "Vivid description or advice given to someone. Peacham treats this among figures of counsel, wherein the speaker setteth forth precepts and instructions for the hearer's benefit, often in memorable and particular terms.",
    etymology: "Greek: diatyposis (formation/instruction)",
    example: "Give every man thy ear, but few thy voice...",
    exampleSource: "Hamlet, Act 1, Scene 3 (Polonius's advice)",
    additionalExamples: [
      { text: "This above all: to thine own self be true.", source: "Hamlet, Act 1, Scene 3" },
      { text: "Let not thy hand be stretched out to receive, and shut when thou shouldest repay.", source: "Ecclesiasticus 4:31" },
      { text: "Be not the first by whom the new are tried, Nor yet the last to lay the old aside.", source: "Pope, Essay on Criticism" },
      { text: "Keep thy heart with all diligence; for out of it are the issues of life.", source: "Proverbs 4:23 (KJV)" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of counsel and instruction" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "diaeresis",
    name: "Diaeresis",
    pronunciation: "dy-air-uh-sis",
    definition: "Pronouncing two adjacent vowels as separate syllables. Peacham discusses such figures of pronunciation among the metaplasmus, noting how poets may divide syllables for the sake of meter or emphasis.",
    etymology: "Greek: diairesis (division)",
    example: "Naïve, Zoë",
    exampleSource: "Linguistic",
    additionalExamples: [
      { text: "Coöperate (archaic spelling).", source: "Historical Usage" },
      { text: "Aërial navigation.", source: "Victorian English" },
      { text: "Noël, the joyous Christmas time.", source: "Traditional Usage" },
      { text: "The Brontë sisters.", source: "Literary Reference" }
    ],
    category: "Grammar",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of metaplasmus affecting pronunciation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "diasyrmus",
    name: "Diasyrmus",
    alsoKnownAs: "Ridicule by Comparison",
    pronunciation: "dy-uh-sir-mus",
    definition: "Rejecting an argument as absurd by ridicule or base comparison; disparaging by mockery. Peacham notes this figure serveth when we reject an adversary's argument not by direct confutation but by scornful comparison to something base or ridiculous, making it appear contemptible.",
    etymology: "Greek: diasyrmos (ridicule/disparagement)",
    example: "A Daniel come to judgment! yea, a Daniel! O wise young judge, how I do honour thee!",
    exampleSource: "The Merchant of Venice, Act 4, Scene 1",
    additionalExamples: [
      { text: "What, is the fellow mad?", source: "Twelfth Night, Act 1, Scene 5" },
      { text: "Thou art as wise as thou art beautiful.", source: "A Midsummer Night's Dream, Act 3, Scene 1" },
      { text: "He speaks plain cannon fire, and smoke and bounce.", source: "King John, Act 2, Scene 1" },
      { text: "Your argument is like a leaky bucket—it holds no water.", source: "Common Modern Expression" },
      { text: "That dog won't hunt.", source: "Southern American Expression (Modern Usage)" },
      { text: "That's like rearranging deck chairs on the Titanic.", source: "Modern Political/Business Expression" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of ridicule and refutation" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is diasyrmus?", answer: "Diasyrmus is the rejection or disparagement of an argument not through direct refutation but through ridicule, scornful comparison, or mockery that makes it appear contemptible. Peacham noted it 'serveth when we reject an adversary's argument by scornful comparison to something base or ridiculous.' Shakespeare's 'A Daniel come to judgment! yea, a Daniel!' (Merchant of Venice) uses ironic praising-as-ridicule — the comparison is too grand, and therefore mocking." },
      { question: "How is diasyrmus different from antirrhesis?", answer: "Both figures reject an argument rather than engaging with it directly. Antirrhesis dismisses with contempt — a flat, angry refusal. Diasyrmus dismisses through ridicule — a scornful or ironic comparison that makes the argument or the arguer appear absurd. Diasyrmus is more elegant and more cutting: it doesn't just say the argument is wrong, it implies it is so weak or ridiculous that only mockery is the appropriate response." },
      { question: "How is diasyrmus used in political rhetoric?", answer: "Political rhetoric uses diasyrmus constantly to deflate opponents rather than debate them. Comparing an opponent's plan to 'rearranging deck chairs on the Titanic' uses diasyrmus — the comparison doesn't refute the plan but makes it appear trivially ineffective. 'That dog won't hunt' is a folk diasyrmus. The figure works by borrowing the contempt of the comparison: if the audience accepts that the comparison is apt, they accept the dismissal." },
      { question: "What is the difference between diasyrmus and sarcasm?", answer: "Sarcasmus is bitter mockery — sharp, often personal, and hostile. Diasyrmus is specifically the use of ridiculous or base comparison to dismiss an argument — it is more intellectual and less personal than sarcasm, though both can overlap. Diasyrmus targets the argument (making it look absurd); sarcasmus tends to target the person making it. In practice, a single cutting remark may combine both figures." },
      { question: "How do you identify diasyrmus in a text?", answer: "Look for moments where an argument, claim, or person is rejected not through counter-evidence but through an unflattering or ridiculous comparison. Ask: is the comparison doing the work of refutation? Is the speaker implying that the thing being compared to reveals the weakness or absurdity of the target? If the dismissal relies on making something seem laughably inadequate through analogy or ironic comparison, diasyrmus is at work." }
    ]
  },
  {
    id: "dicaeologia",
    name: "Dicaeologia",
    pronunciation: "dy-kee-uh-loh-jee-uh",
    definition: "Defending one's words or acts with reasonable excuses. Peacham places this among figures of defense, noting it serveth when we render a just cause or reasonable excuse for that which we have said or done, thereby clearing ourselves of blame.",
    etymology: "Greek: dikaiologia (plea in defense)",
    example: "You call me misbeliever, cut-throat dog, and spit upon my Jewish gaberdine, and all for use of that which is mine own.",
    exampleSource: "The Merchant of Venice, Act 1, Scene 3 (Shakespeare)",
    additionalExamples: [
      { text: "I was but young, and ignorant of my duty.", source: "Classical Rhetoric" },
      { text: "I am a man More sinned against than sinning.", source: "King Lear, Act 3, Scene 2" },
      { text: "I meant not to displease you, only to obey my master.", source: "Renaissance Drama" },
      { text: "If I have done wrong, it was in haste and not from malice.", source: "Cicero, Pro Milone" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of defense and excuse" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "dilemma",
    name: "Dilemma",
    pronunciation: "di-lem-uh",
    definition: "Offering two choices, both of which are unfavorable. Peacham treats this among figures of argumentation, noting it is a powerful form wherein the adversary is caught between two horns, neither of which offereth escape.",
    etymology: "Greek: di (two) + lemma (premise)",
    example: "To be, or not to be: that is the question: whether 'tis nobler in the mind to suffer the slings and arrows of outrageous fortune, or to take arms against a sea of troubles.",
    exampleSource: "Hamlet, Act 3, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "To sue to live, I find I seek to die; And, seeking death, find life.", source: "Measure for Measure, Act 3, Scene 1" },
      { text: "If it were done when 'tis done, then 'twere well It were done quickly.", source: "Macbeth, Act 1, Scene 7" },
      { text: "To fly, and yet be caught; to stay, and yet be slain.", source: "Classical Rhetoric" },
      { text: "If I must die, I will encounter darkness as a bride.", source: "Measure for Measure, Act 3, Scene 1" }
    ],
    category: "Logos",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of argumentation" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" },
      { author: "Aristotle", work: "Rhetoric", year: "c. 350 BC" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "dirimens_copulatio",
    name: "Dirimens Copulatio",
    pronunciation: "di-ri-mens kop-yoo-lay-she-oh",
    definition: "Mentioning a balancing or opposing fact to prevent the argument from being one-sided. Peacham notes this figure of qualification serveth to present both sides of a matter, joining praise with dispraise or affirmation with denial, that the argument may seem more balanced and judicious.",
    etymology: "Latin: separating union",
    example: "Not that I loved Caesar less, but that I loved Rome more.",
    exampleSource: "Julius Caesar, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "He is wise, but not wise enough.", source: "Classical Rhetoric" },
      { text: "She has beauty, but beauty without grace.", source: "Renaissance Poetry" },
      { text: "I love the man, but not his ways.", source: "Medieval Rhetoric" },
      { text: "The speech was eloquent, but unconvincing.", source: "Cicero" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of qualification and balance" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "distinctio",
    name: "Distinctio",
    pronunciation: "dis-tink-she-oh",
    definition: "Explicit definition of or elaboration upon the meaning or meanings of a particular word. Peacham places this among figures of explication, noting it serveth when we distinguish the sense of a word to prevent ambiguity or to direct the hearer to our intended meaning.",
    etymology: "Latin: distinctio (distinction)",
    example: "What is a man, if his chief good and market of his time be but to sleep and feed? A beast, no more.",
    exampleSource: "Hamlet, Act 4, Scene 4 (Shakespeare)",
    additionalExamples: [
      { text: "I call that peace, not which is the absence of war, but the presence of justice.", source: "Spinoza (Adapted)" },
      { text: "When I say love, I mean not mere affection, but complete devotion.", source: "Classical Rhetoric" },
      { text: "By freedom I mean not license, but ordered liberty.", source: "Political Philosophy" },
      { text: "The word faith here signifies not mere belief, but active trust.", source: "Theological Rhetoric" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of explication and definition" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "dysphemism",
    name: "Dysphemism",
    alsoKnownAs: "Harsh Expression",
    pronunciation: "dis-fuh-miz-um",
    definition: "Substitution of a harsh or offensive expression for a neutral one (opposite of Euphemism). Peacham treats this as the contrary of Euphemismus, noting that speakers may employ harsh terms either from disdain, for satirical effect, or to express contempt.",
    etymology: "Greek: dys (bad) + pheme (speech)",
    example: "This thing of darkness I acknowledge mine.",
    exampleSource: "The Tempest, Act 5, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "Worm food (for a corpse).", source: "Colloquial Usage" },
      { text: "Bone-box (for coffin).", source: "Historical Slang" },
      { text: "To croak (for to die).", source: "Common Slang" },
      { text: "Kick the bucket (for to die).", source: "Colloquial Usage" }
    ],
    category: "Ethos",
    difficulty: "Apprentice",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to Euphemismus as its contrary" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  // E
  {
    id: "ecphonesis",
    name: "Ecphonesis",
    alsoKnownAs: "Exclamation",
    pronunciation: "ek-foh-nee-sis",
    definition: "An emotional exclamation. Peacham places this among the principal figures of exclamation, noting it serveth when the speaker, moved by strong affection such as grief, wonder, or indignation, bursteth forth into passionate outcry.",
    etymology: "Greek: ekphonesis (exclamation)",
    example: "O, woe is me, To have seen what I have seen, see what I see!",
    exampleSource: "Hamlet, Act 3, Scene 1",
    additionalExamples: [
      { text: "O Romeo, Romeo! wherefore art thou Romeo?", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "O, what a fall was there, my countrymen!", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "O brave new world, That has such people in't!", source: "The Tempest, Act 5, Scene 1" },
      { text: "Alas, poor Yorick!", source: "Hamlet, Act 5, Scene 1" }
    ],
    category: "Pathos",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among principal figures of exclamation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "ecthlipsis",
    name: "Ecthlipsis",
    pronunciation: "ek-thlip-sis",
    definition: "Omission of a final syllable or consonant for the sake of meter. Peacham lists this among figures of metaplasmus, noting that poets employ such contractions to fit their verse to the required measure.",
    etymology: "Greek: ekthlipsis (squeezing out)",
    example: "Th' (for the)",
    exampleSource: "Poetic Usage",
    additionalExamples: [
      { text: "Th' expense of spirit in a waste of shame.", source: "Sonnet 129" },
      { text: "T' have done what I have done.", source: "Hamlet, Act 3, Scene 1" },
      { text: "Th' immortal gods.", source: "Timon of Athens, Act 1, Scene 1" },
      { text: "I' th' East my pleasure lies.", source: "Antony and Cleopatra, Act 2, Scene 3" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of metaplasmus" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "effictio",
    name: "Effictio",
    alsoKnownAs: "Physical Description",
    pronunciation: "ef-fik-she-oh",
    definition: "A detailed description of a person's physical attributes. Peacham places this among figures of description, noting it serveth when we describe the form and feature of a person from head to foot, painting a lively portrait in words.",
    etymology: "Latin: effingere (to fashion)",
    example: "Age cannot wither her, nor custom stale her infinite variety: other women cloy the appetites they feed, but she makes hungry where most she satisfies.",
    exampleSource: "Antony and Cleopatra, Act 2, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "A form indeed, Where every god did seem to set his seal.", source: "Hamlet, Act 3, Scene 4" },
      { text: "Her cheek, her chin, her neck, her breasts, are dyed in blood.", source: "Venus and Adonis" },
      { text: "His eye begets occasion for his wit; For every object that the one doth catch The other turns to a mirth-moving jest.", source: "Love's Labour's Lost, Act 2, Scene 1" },
      { text: "An eye like Mars, to threaten and command.", source: "Hamlet, Act 3, Scene 4" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of personal description" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is effictio?", answer: "Effictio (from Latin: to fashion or portray) is the detailed description of a person's physical appearance — face, body, bearing, and dress — in such a way that the listener can see them before their eyes. Peacham placed it among the figures of description, noting it 'serveth to portray the form and feature of a person from head to foot, painting a lively portrait in words.' Enobarbus's description of Cleopatra in Antony and Cleopatra is its greatest expression in English." },
      { question: "What is the most famous example of effictio in Shakespeare?", answer: "'Age cannot wither her, nor custom stale her infinite variety: other women cloy the appetites they feed, but she makes hungry where most she satisfies' (Antony and Cleopatra, Act 2, Scene 2) is perhaps the most celebrated character description in Shakespeare. It is effictio in its fullest sense — not a catalogue of physical features but a portrait of overwhelming vitality and magnetism. The description makes Cleopatra present for the audience even though she is offstage." },
      { question: "How is effictio different from prosopographia?", answer: "Prosopographia specifically describes a person's face or countenance — their expression, features, and colouring. Effictio is broader — it encompasses the full physical portrait, from face to bearing to overall impression. A prosopographia focuses on the face ('a countenance more in sorrow than in anger'); an effictio describes the whole person. In practice, many descriptions combine both: face and body together create the complete portrait." },
      { question: "What techniques make effictio effective?", answer: "The most powerful effictio goes beyond physical features to capture something essential about the person — their energy, presence, or inner quality as it shows in their exterior. Enobarbus's Cleopatra is memorable not for the colour of her eyes but for her 'infinite variety' — a quality that makes her more vivid than any precise physical description could. The best effictio reveals character through appearance rather than cataloguing it." },
      { question: "How do you analyse effictio in a text?", answer: "Identify what physical or visible qualities are described, and then ask what they communicate about the person's inner character, status, or significance. Physical description in literature is almost never neutral: every choice of what to describe and how reflects the speaker's attitude and the text's values. Ask: why does the writer dwell on this particular feature? What does the choice of adjectives reveal about how this person is meant to be understood?" }
    ]
  },
  {
    id: "ellipsis",
    name: "Ellipsis",
    pronunciation: "ih-lip-sis",
    definition: "Omission of a word or words readily implied by context. Peacham notes this figure of grammatical shortening serveth when we leave out words that may easily be supplied by the hearer's understanding, giving speed and force to speech.",
    etymology: "Greek: elleipsis (omission)",
    example: "And he to England shall along with you.",
    exampleSource: "Hamlet, Act 3, Scene 3 (omits 'go')",
    additionalExamples: [
      { text: "I will to my honest knight Falstaff.", source: "Merry Wives of Windsor, Act 2, Scene 2 (omits 'go')" },
      { text: "I must to Coventry.", source: "Henry IV Part 1, Act 4, Scene 2 (omits 'go')" },
      { text: "I'll to my book.", source: "The Tempest, Act 3, Scene 1 (omits 'go')" },
      { text: "I will to the king.", source: "Hamlet, Act 4, Scene 7 (omits 'go')" }
    ],
    category: "Grammar",
    difficulty: "Apprentice",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of grammatical shortening" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is ellipsis as a rhetorical figure?", answer: "In classical rhetoric, ellipsis is the deliberate omission of a word or words that the reader or listener can easily supply from context. Peacham described it as leaving out what 'may easily be supplied by the hearer's understanding, giving speed and force to speech.' Shakespeare uses it constantly: 'I must to Coventry' (omitting 'go') gives a breathless urgency that 'I must go to Coventry' does not." },
      { question: "Is rhetorical ellipsis just the three dots (...)?", answer: "No — the punctuation mark (…) is a modern editorial convention that borrows the same Greek word. Rhetorical ellipsis is a grammatical figure: the omission of understood words from a sentence. 'He to England shall along with you' (Hamlet) omits 'go' — the meaning is complete without it, but the compression gives the line drive. The punctuation mark signals omitted text in a quote; the rhetorical figure signals omitted grammar in a construction." },
      { question: "What is the difference between ellipsis and aposiopesis?", answer: "Both involve something missing from a sentence, but the reasons differ. Ellipsis omits words that are grammatically recoverable — the meaning is fully clear, and the omission creates speed and efficiency. Aposiopesis breaks off mid-sentence due to strong emotion or deliberate withholding — the meaning is left genuinely incomplete. 'I must to Coventry' is ellipsis. 'I will have such revenges on you — what they are, yet I know not' is aposiopesis." },
      { question: "Why do writers use ellipsis?", answer: "Ellipsis compresses speech, removing filler words and creating pace. It can imply urgency ('Come!'), shared understanding between characters, or a speaker who is too agitated or rushed to complete their grammar. In dramatic writing, it can also suggest breathlessness, fear, or haste — the characters' minds are running faster than their words." },
      { question: "How do you analyse ellipsis in A-Level English?", answer: "In analysis, note that ellipsis speeds up the rhythm of a passage and can create a sense of urgency, efficiency, or intimacy. When two characters use elliptical speech with each other, it often signals a close relationship — they finish each other's sentences, or leave things unsaid because they are mutually understood. In persuasive writing, ellipsis can create a brisk, confident tone — the speaker does not need to spell everything out." }
    ]
  },
  {
    id: "enallage",
    name: "Enallage",
    alsoKnownAs: "Grammar Interchange",
    pronunciation: "en-al-uh-jee",
    definition: "Substitution of one grammatical form for another (similar to Anthimeria). Peacham treats this among figures of grammatical change, noting it serveth when we exchange one part of speech for another, or one form of a word for another, to give novelty or force to expression.",
    etymology: "Greek: enallage (interchange)",
    example: "Is there not wars? Is there not employment?",
    exampleSource: "Henry IV Part 2, Act 1, Scene 2",
    additionalExamples: [
      { text: "Think Different.", source: "Apple Advertising Campaign, 1997 (adjective for adverb)" },
      { text: "We was robbed!", source: "Boxing Manager Joe Jacobs, 1932" },
      { text: "Curiouser and curiouser!", source: "Alice's Adventures in Wonderland, Lewis Carroll" },
      { text: "I'll queen it no inch farther.", source: "The Winter's Tale, Act 4, Scene 4" },
      { text: "Grace me no grace, nor uncle me no uncle.", source: "Richard II, Act 2, Scene 3" },
      { text: "Got Milk?", source: "California Milk Processor Board, 1993 (omits auxiliary verb)" },
      { text: "Strong you are. Wise you have become.", source: "Yoda, Star Wars: Return of the Jedi" },
      { text: "We wants it, we needs it.", source: "Gollum, The Lord of the Rings" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of grammatical change" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "enargia",
    name: "Enargia",
    alsoKnownAs: "Vivid Description",
    pronunciation: "en-ar-jee-uh",
    definition: "Vivid description that appeals to the senses. Peacham places this among the most powerful figures of description, noting it serveth to set forth a thing so evidently that it seemeth to be present before the hearer's eyes, moving the affections as if they beheld it themselves.",
    etymology: "Greek: enargeia (visible, palpable)",
    example: "The barge she sat in, like a burnish'd throne, Burn'd on the water: the poop was beaten gold...",
    exampleSource: "Antony and Cleopatra, Act 2, Scene 2",
    additionalExamples: [
      { text: "Light thickens, and the crow Makes wing to th' rooky wood.", source: "Macbeth, Act 3, Scene 2" },
      { text: "The multitudinous seas incarnadine, Making the green one red.", source: "Macbeth, Act 2, Scene 2" },
      { text: "Of Pandemonium, city and proud seat Of Lucifer.", source: "Milton, Paradise Lost" },
      { text: "See how she leans her cheek upon her hand! O, that I were a glove upon that hand.", source: "Romeo and Juliet, Act 2, Scene 2" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of vivid description" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "enthymeme",
    name: "Enthymeme",
    alsoKnownAs: "Implied Reasoning",
    pronunciation: "en-thuh-meem",
    definition: "A syllogism with one premise implied rather than expressed. Peacham treats this among figures of reasoning, noting it is a truncated syllogism most effective in oratory, where the hearer supplieth the missing premise from common knowledge.",
    etymology: "Greek: enthymema (thought/piece of reasoning)",
    example: "He is a man, therefore he is mortal. (Implied: All men are mortal)",
    exampleSource: "Aristotle (Classic Logic)",
    additionalExamples: [
      { text: "Brutus is an honorable man. (Implied: Honorable men do not lie.)", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "All that glitters is not gold. (Implied: Some things that glitter are not gold.)", source: "The Merchant of Venice, Act 2, Scene 7" },
      { text: "He is a soldier; therefore he is brave.", source: "Classical Rhetoric" },
      { text: "She is a mother; therefore she loves her children.", source: "Aristotle, Rhetoric" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of reasoning" },
      { author: "Aristotle", work: "Rhetoric", year: "c. 350 BC" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "enumeratio",
    name: "Enumeratio",
    alsoKnownAs: "Listing",
    pronunciation: "ee-noo-muh-ray-she-oh",
    definition: "Partitioning a subject into its constituent parts. Peacham places this among figures of division, noting it serveth when we divide a whole into its parts or recount the particulars of a subject, making the matter more clear and memorable.",
    etymology: "Latin: enumerare (to count out)",
    example: "Much have I travell'd in the realms of gold, and many goodly states and kingdoms seen.",
    exampleSource: "On First Looking into Chapman's Homer, John Keats (1816)",
    additionalExamples: [
      { text: "Air, fire, water, and earth—all four elements were present.", source: "Classical Philosophy" },
      { text: "Friends, Romans, countrymen.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "Neither combats, nor battles, nor sieges, nor surrenders.", source: "Cicero, Pro Milone" },
      { text: "The eye, the ear, the hand, the heart.", source: "Renaissance Poetry" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of division" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "epanalepsis",
    name: "Epanalepsis",
    alsoKnownAs: "Beginning-End Repetition",
    pronunciation: "ep-uh-nuh-lep-sis",
    definition: "Repetition at the end of a clause of the word that occurred at the beginning of the clause. Peacham places this among figures of repetition, noting it serveth to create a circular structure that fixeth the word in memory and giveth a sense of completion.",
    etymology: "Greek: epi (upon) + analepsis (taking up again)",
    example: "Blood hath bought blood, and blows have answer'd blows.",
    exampleSource: "King John, Act 2, Scene 1",
    additionalExamples: [
      { text: "Nothing will come of nothing.", source: "King Lear, Act 1, Scene 1 ('nothing' begins and ends)" },
      { text: "Severe to his servants, to his children severe.", source: "Classical Rhetoric" },
      { text: "Possessing what we have, much have we not.", source: "Seneca (adapted)" },
      { text: "Believing, we rejoice, and rejoicing, believe.", source: "Augustine (adapted)" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of repetition" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ],
    faqs: [
      { question: "What is epanalepsis?", answer: "Epanalepsis is the repetition of the opening word or phrase at the end of the same clause or sentence, creating a circular structure. Peacham placed it among the figures of repetition, noting it 'giveth a sense of completion' to the clause. 'Nothing will come of nothing' (King Lear, Act 1) repeats 'nothing' at the start and effectively at the end of the thought. 'Blood hath bought blood, and blows have answer'd blows' (King John) uses the figure twice in one line." },
      { question: "What is the difference between epanalepsis and inclusio?", answer: "Both figures involve repeating the opening at the close, but at different scales. Epanalepsis operates within a single clause or sentence: 'nothing will come of nothing.' Inclusio frames an entire passage, section, or work — the repetition operates between the opening and closing paragraphs or stanzas. Think of epanalepsis as the sentence-level version of inclusio: the same structural principle of returning to the start, but compressed into a single utterance." },
      { question: "What is the effect of epanalepsis?", answer: "The circular structure creates a sense of completeness and finality — the sentence has arrived back where it started, implying that no escape or alternative exists. Lear's 'nothing will come of nothing' is especially bleak because the circularity is the meaning: there is no way out of the nothing he has decreed. In more positive contexts, the return to the opening word can suggest resolution or wholeness: 'believing, we rejoice, and rejoicing, believe.'" },
      { question: "How is epanalepsis used in the Bible?", answer: "The King James Bible is rich in epanalepsis. 'Rejoice in the Lord always: and again I say, Rejoice' (Philippians 4:4) uses a slight variation of the figure. 'I am that I am' (Exodus 3:14) is epanalepsis compressed into three words — the repetition of 'I am' says that God's identity is self-defining and self-sufficient. The circularity of epanalepsis is well-suited to theological statements about divine unchangeability." },
      { question: "How do you identify epanalepsis in an unseen text?", answer: "Look for a clause or sentence where the word or phrase that opens also appears at the end or near the end, creating a ring-like structure. Then ask whether this circular return is meaningful or merely incidental. True epanalepsis uses the return to create emphasis, inevitability, or irony. The key test: does the closing repetition feel like an arrival — a sense that the sentence has come full circle deliberately?" }
    ]
  },
  {
    id: "epanodos",
    name: "Epanodos",
    pronunciation: "ep-an-oh-dos",
    definition: "Returning to the main terms of a subject to explain them in detail. Peacham treats this among figures of explication, noting it serveth when we first mention two or more things together, then return to explain each in particular order.",
    etymology: "Greek: epanodos (return)",
    example: "For Brutus is an honourable man; so are they all, all honourable men.",
    exampleSource: "Julius Caesar, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "Let us examine the virtues and vices: his virtues were courage and wisdom; his vices, sloth and envy.", source: "Classical Rhetoric" },
      { text: "Men and women came: the men to fight, the women to mourn.", source: "Medieval Drama" },
      { text: "He spoke of love and war; of love with tenderness, of war with fury.", source: "Renaissance Poetry" },
      { text: "We need bread and circuses: bread to fill our bellies, circuses to distract our minds.", source: "Juvenal" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of explication and return" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "epanorthosis",
    name: "Epanorthosis",
    alsoKnownAs: "Self-Correction",
    pronunciation: "ep-an-or-thoh-sis",
    definition: "Immediate rephrasing for emphasis or correction. Peacham places this among figures of correction, noting it serveth when the speaker correcteth what he hath said, as if the first expression were not strong enough, or not precise enough for his meaning.",
    etymology: "Greek: epanorthosis (correction)",
    example: "I loved not wisely but too well.",
    exampleSource: "Othello, Act 5, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "This was the unkindest cut of all—nay, 'twas the cruelest.", source: "Julius Caesar (Adapted)" },
      { text: "He was brave—no, he was foolhardy.", source: "Classical Rhetoric" },
      { text: "I love the man—or, to be more precise, I pity him.", source: "Renaissance Drama" },
      { text: "It was a mistake—rather, it was a catastrophe.", source: "Modern Rhetoric" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of correction" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "epanthodos",
    name: "Epanthodos",
    pronunciation: "ep-an-thoh-dos",
    definition: "Return to a previous statement. Peacham relates this to figures of transition, noting it serveth when the speaker returneth to resume a point or argument that was interrupted or left unfinished.",
    etymology: "Greek: variation of epanodos",
    example: "Fair is foul, and foul is fair.",
    exampleSource: "Macbeth, Act 1, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "But, as I was saying...", source: "Conversational Usage" },
      { text: "To resume the thread of my argument...", source: "Classical Rhetoric" },
      { text: "Now, where was I? Ah yes...", source: "Common Usage" },
      { text: "To take up the matter we were discussing...", source: "Cicero, De Oratore" }
    ],
    category: "Logos",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of transition and resumption" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "epicrisis",
    name: "Epicrisis",
    pronunciation: "ep-i-kry-sis",
    definition: "Commenting on a passage just cited. Peacham notes this figure serveth when we add our own judgment or comment upon something quoted or related, thereby directing the hearer how to understand or evaluate it.",
    etymology: "Greek: epikrisis (determination)",
    example: "He said he would return: words spoken with tears, which I take to be a kind of fool's-gold — bright in the speaking, worthless in the event.",
    exampleSource: "Troilus and Cressida, Act 5, Scene 3 (Shakespeare)",
    additionalExamples: [
      { text: "Thus spoke the tyrant—and I tremble to recall his words.", source: "Classical Rhetoric" },
      { text: "He promised faithfulness—a promise worth nothing.", source: "Renaissance Drama" },
      { text: "As the prophet said, and rightly so...", source: "Biblical Commentary" },
      { text: "Cicero writes thus, and we must heed his wisdom.", source: "Academic Usage" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of commentary and judgment" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "epiphonema",
    name: "Epiphonema",
    alsoKnownAs: "Concluding Statement",
    pronunciation: "ep-i-foh-nee-muh",
    definition: "A striking summary or exclamation at the end of a passage. Peacham places this among figures of exclamation, noting it serveth to conclude a narration or argument with a brief and pithy sentence that summeth up the whole matter memorably.",
    etymology: "Greek: epiphonema (exclamation)",
    example: "Et tu, Bruté? Then fall, Caesar!",
    exampleSource: "Julius Caesar, Act 3, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "So falls the house of Priam. So ends the glory of Troy.", source: "Classical Drama" },
      { text: "Thus conscience does make cowards of us all.", source: "Hamlet, Act 3, Scene 1" },
      { text: "So shines a good deed in a naughty world.", source: "The Merchant of Venice, Act 5, Scene 1" },
      { text: "Here ends the matter.", source: "Cicero" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of exclamation and conclusion" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "epimone",
    name: "Epimone",
    seoTitle: "Epimone: Definition & Meaning — Persistent Repetition | Wit & Word",
    seoDescription: "Epimone is the rhetorical figure of dwelling on a point — returning again and again to the same idea for emphasis. Used by Shakespeare, MLK, and the King James Bible. Definition and examples.",
    alsoKnownAs: "Persistent Repetition",
    pronunciation: "eh-pim-oh-nee",
    definition: "Persistent repetition of the same point or phrase for emphasis; dwelling on a point. Peacham notes this figure serveth when the orator returneth again and again to the same thought, repeating it for the sake of emphasis and to fix it firmly in the hearer's memory.",
    etymology: "Greek: epimone (perseverance/dwelling upon)",
    example: "Who is here so base that would be a bondman? If any, speak; for him have I offended. Who is here so rude that would not be a Roman?",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    additionalExamples: [
      { text: "O judgment! thou art fled to brutish beasts, And men have lost their reason.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "Tomorrow, and tomorrow, and tomorrow, Creeps in this petty pace from day to day.", source: "Macbeth, Act 5, Scene 5" },
      { text: "Comfort ye, comfort ye my people, saith your God.", source: "Isaiah 40:1 (KJV)" },
      { text: "Let freedom ring from the prodigious hilltops... Let freedom ring from every hill and molehill.", source: "Martin Luther King Jr., I Have a Dream (1963)" },
      { text: "I have a dream... I have a dream... I have a dream today.", source: "Martin Luther King Jr., I Have a Dream (1963)" },
      { text: "Stay with me. Stay with me. Stay with me.", source: "Common Dramatic Dialogue (Film/TV)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of repetition for emphasis" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "epiphora",
    name: "Epiphora (Epistrophe)",
    alsoKnownAs: "Repetition at the End",
    pronunciation: "ih-pif-er-uh",
    definition: "Repetition of the same word or phrase at the end of successive clauses or sentences. Peacham places this among figures of repetition (also called Epistrophe), noting it is the contrary of Anaphora, ending rather than beginning clauses with the same word, creating emphasis and rhythmic force.",
    etymology: "Greek: epiphora (bringing to)",
    example: "I'll have my bond! Speak not against my bond! I have sworn an oath that I will have my bond!",
    exampleSource: "The Merchant of Venice, Act 3, Scene 3",
    additionalExamples: [
      { text: "Government of the people, by the people, for the people.", source: "Lincoln, Gettysburg Address" },
      { text: "When I was a child, I spake as a child, I understood as a child, I thought as a child.", source: "1 Corinthians 13:11 (KJV)" },
      { text: "The time for the healing of the wounds has come. The moment to bridge the chasms that divide us has come.", source: "Mandela, Inaugural Address" },
      { text: "See how they run. See how they run.", source: "Nursery Rhyme" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed as Epistrophe among figures of repetition" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "epiplexis",
    name: "Epiplexis",
    seoTitle: "Epiplexis: Definition & Meaning — The Question That Rebukes | Wit & Word",
    seoDescription: "Epiplexis is asking a question not to get an answer, but to shame or rebuke — 'Have you no eyes? Have you no shame?' Definition, examples from Shakespeare and Cicero, and how to use it.",
    pronunciation: "ep-i-plek-sis",
    definition: "Asking questions to reproach or grieve rather than to elicit information. Peacham places this among figures of exclamation, noting it serveth when we ask not to learn but to rebuke, chide, or upbraid, expressing indignation through the form of questioning.",
    etymology: "Greek: epiplexis (rebuke)",
    example: "Have you no eyes? Have you no shame?",
    exampleSource: "Hamlet, Act 3, Scene 4",
    additionalExamples: [
      { text: "If you prick us, do we not bleed? If you tickle us, do we not laugh?", source: "The Merchant of Venice, Act 3, Scene 1" },
      { text: "What, art thou mad? art thou a woman?", source: "Taming of the Shrew, Act 4, Scene 3" },
      { text: "Do you not see? Do you not understand?", source: "Classical Rhetoric" },
      { text: "How long, O Catiline, will you abuse our patience?", source: "Cicero, First Catilinarian Oration" }
    ],
    category: "Pathos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of exclamation and rebuke" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "epithet",
    name: "Epithet",
    pronunciation: "ep-i-thet",
    definition: "Adjective or descriptive phrase expressing a quality characteristic of the person or thing mentioned. Peacham treats this among the tropes, noting it is an adjunct that describeth the nature or quality of a thing and serveth to amplify, to praise, or to dispraise with a single added word.",
    etymology: "Greek: epithetos (added)",
    example: "Star-crossed lovers.",
    exampleSource: "Romeo and Juliet, Prologue",
    additionalExamples: [
      { text: "Rosy-fingered dawn.", source: "Homer, Odyssey" },
      { text: "Swift-footed Achilles.", source: "Homer, Iliad" },
      { text: "Wine-dark sea.", source: "Homer, Odyssey" },
      { text: "Grey-eyed Athena.", source: "Homer, Iliad" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among the tropes of amplification" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is an epithet in literature?", answer: "An epithet is an adjective or descriptive phrase expressing a quality so characteristic of a person or thing that it becomes attached to them. Peacham described it as 'an adjunct that describeth the nature or quality of a thing.' Homer's 'rosy-fingered dawn' and 'wine-dark sea' are classic epithets — the description has bonded so completely with the subject that they are inseparable." },
      { question: "What is a Homeric epithet?", answer: "A Homeric epithet is a fixed, repeated phrase used alongside a character's name in Greek epic poetry: 'swift-footed Achilles', 'grey-eyed Athena', 'wily Odysseus'. These formulaic epithets served a mnemonic function in oral tradition, helping bards fill metrical requirements while keeping characters distinct. They also function rhetorically — each repetition reinforces the character's defining quality." },
      { question: "What is the difference between an epithet and a simple adjective?", answer: "An adjective describes. An epithet defines — it attaches so firmly to the noun that together they form a single concept. 'A cold morning' uses an adjective. 'Star-crossed lovers' (Romeo and Juliet) is an epithet: 'star-crossed' has become inseparable from this particular type of lover. An epithet condenses a whole history or quality into a hyphenated tag." },
      { question: "How are epithets used in GCSE set texts?", answer: "Shakespeare uses epithets to fix characters in the audience's imagination: 'star-crossed lovers' (Romeo and Juliet), 'the Moor of Venice' (Othello). Dickens uses them to characterise quickly: Scrooge is described through a series of epithet-like compounds ('hard and sharp as flint', 'solitary as an oyster'). In analysis, ask what quality the epithet freezes in time and why the writer chose that particular defining characteristic." },
      { question: "Can epithets be negative or ironic?", answer: "Yes. When the epithet contradicts the truth, the effect is ironic. Antony repeatedly calling Brutus 'an honourable man' in Julius Caesar turns an epithet into a weapon — the repeated phrase gradually drains of honour and fills with accusation. This technique is related to antonomasia, where a person is renamed by their defining quality, whether flattering or damning." }
    ]
  },
  {
    id: "epizeuxis",
    name: "Epizeuxis",
    alsoKnownAs: "Immediate Word Repetition",
    pronunciation: "ep-uh-zook-sis",
    definition: "The immediate repetition of a word for vehemence or emphasis, with no words between. Peacham notes this figure 'serveth to expresse a vehement affection' and is most powerful when the speaker is moved by strong emotion such as grief, indignation, or wonder.",
    etymology: "Greek: epizeugnynai (to fasten together)",
    example: "Howl, howl, howl, howl! O, you are men of stones!",
    exampleSource: "King Lear, Act 5, Scene 3",
    additionalExamples: [
      { text: "Row, row, row your boat, gently down the stream.", source: "Traditional Nursery Rhyme" },
      { text: "O, horror, horror, horror!", source: "Macbeth, Act 2, Scene 3" },
      { text: "Never, never, never, never, never!", source: "King Lear, Act 5, Scene 3" },
      { text: "O night, night, night!", source: "Othello, Act 5, Scene 2" },
      { text: "Then kill, kill, kill, kill, kill, kill!", source: "King Lear, Act 4, Scene 6" },
      { text: "Holy, holy, holy, is the LORD of hosts: the whole earth is full of his glory.", source: "Isaiah 6:3 (KJV)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of vehement repetition" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "erotema",
    name: "Erotema (Rhetorical Question)",
    pronunciation: "er-oh-tee-muh",
    definition: "The classical term for rhetorical question. Peacham places this among the most powerful figures of speech, noting it is an interrogation not expecting an answer, for the answer is implied and evident, used to affirm or deny strongly, or to stir the hearer's emotions.",
    etymology: "Greek: erotema (question)",
    example: "Shall I compare thee to a summer's day?",
    exampleSource: "Sonnet 18",
    additionalExamples: [
      { text: "What's in a name?", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "If you prick us, do we not bleed?", source: "The Merchant of Venice, Act 3, Scene 1" },
      { text: "Who would fardels bear, To grunt and sweat under a weary life?", source: "Hamlet, Act 3, Scene 1" },
      { text: "Is this a dagger which I see before me?", source: "Macbeth, Act 2, Scene 1" },
      { text: "Canst thou draw out leviathan with an hook?", source: "Job 41:1 (KJV)" },
      { text: "Am I my brother's keeper?", source: "Genesis 4:9 (KJV)" },
      { text: "What is a man, if his chief good and market of his time be but to sleep and feed?", source: "Hamlet, Act 4, Scene 4" },
      { text: "What is life if, full of care, we have no time to stand and stare?", source: "W.H. Davies, Leisure (1911)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among the most powerful figures of speech" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ],
    faqs: [
      { question: "What is erotema?", answer: "Erotema is the classical term for a rhetorical question — a question posed not to receive an answer but to make a point more powerfully than direct statement. Peacham called it 'an interrogation not expecting an answer, for the answer is implied and evident.' 'If you prick us, do we not bleed?' (The Merchant of Venice) asserts shared humanity far more forcefully than a plain declaration would." },
      { question: "Is erotema just another word for rhetorical question?", answer: "Yes — erotema is the technical classical term for what we now commonly call a rhetorical question. The Greek word refers specifically to the question form used as an assertion or challenge rather than a genuine inquiry. Modern GCSE mark schemes use 'rhetorical question'; A-Level and university-level analysis may use 'erotema' to signal awareness of the classical rhetorical tradition." },
      { question: "Why do writers and speakers use rhetorical questions?", answer: "A question forces the listener to engage mentally, even if only to formulate the obvious answer. This creates active participation — the audience thinks alongside the speaker rather than being passive recipients. 'Shall I compare thee to a summer's day?' (Sonnet 18) draws the reader immediately into the poem's central comparison. In argument, 'Who here would be a slave?' demands not an answer but an identification." },
      { question: "How do you analyse a rhetorical question in GCSE English?", answer: "Identify what answer the question implies, then explain why the writer asks rather than states. The gap between question and implied answer is where the rhetorical work happens. 'Is this a dagger which I see before me?' is technically a question, but Macbeth knows the answer — the question form reveals his horrified disbelief. In analysis, ask: why couldn't this be a statement? What would be lost?" },
      { question: "What are the most famous examples of erotema in Shakespeare?", answer: "'Shall I compare thee to a summer's day?' (Sonnet 18) opens the poem with an engaged, almost conversational question. 'What's in a name?' (Romeo and Juliet) proposes that names are arbitrary. 'If you prick us, do we not bleed?' (The Merchant of Venice) argues for shared humanity through a series of increasingly unavoidable questions. Each works by making the implied answer feel logically inescapable." }
    ]
  },
  {
    id: "ethopoeia",
    name: "Ethopoeia",
    pronunciation: "eth-oh-pee-uh",
    definition: "Description and portrayal of a character's natural propensities, manners, and affections. Peacham places this among figures of description, noting it serveth to set forth the nature, disposition, and qualities of a person so lively that the hearer may seem to behold him present.",
    etymology: "Greek: ethos (character) + poiein (to make)",
    example: "He was a man, take him for all in all, I shall not look upon his like again.",
    exampleSource: "Hamlet, Act 1, Scene 2",
    additionalExamples: [
      { text: "He hath a daily beauty in his life That makes me ugly.", source: "Othello, Act 5, Scene 1 (Iago characterizing Cassio)" },
      { text: "His life was gentle, and the elements So mix'd in him that Nature might stand up And say to all the world 'This was a man!'", source: "Julius Caesar, Act 5, Scene 5" },
      { text: "A flatterer never seems to be a flatterer.", source: "Theophrastus, Characters" },
      { text: "The envious man grows lean at the prosperity of his neighbor.", source: "Horace" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of description" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "eucharistia",
    name: "Eucharistia",
    pronunciation: "yoo-kuh-ris-tee-uh",
    definition: "Giving thanks. Peacham places this among figures of affection, noting it is an expression of gratitude whereby the speaker acknowledgeth benefits received, whether from God or man, moving the hearer to goodwill.",
    etymology: "Greek: eucharistia (gratitude)",
    example: "I thank my God for my humility.",
    exampleSource: "Richard III, Act 2, Scene 1",
    additionalExamples: [
      { text: "I thank thee, moon, for shining now so bright.", source: "A Midsummer Night's Dream, Act 5, Scene 1" },
      { text: "In every thing give thanks.", source: "1 Thessalonians 5:18 (KJV)" },
      { text: "I thank my stars I am not proud.", source: "Twelfth Night, Act 2, Scene 3" },
      { text: "Thanks be to God, which giveth us the victory.", source: "1 Corinthians 15:57 (KJV)" }
    ],
    category: "Ethos",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of affection and gratitude" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "euphemism",
    name: "Euphemism",
    pronunciation: "yoo-fuh-miz-uhm",
    definition: "Substitution of an agreeable or at least non-offensive expression for one whose plainer meaning might be harsh or unpleasant. Peacham places this among tropes of moderation, noting it serveth to cover matters unseemly or unpleasant with more civil and courteous terms, thereby avoiding offense while still conveying the sense intended.",
    etymology: "Greek: euphemismos (use of good words)",
    example: "I am one, sir, that comes to tell you your daughter and the Moor are now making the beast with two backs.",
    exampleSource: "Othello, Act 1, Scene 1",
    additionalExamples: [
      { text: "He has gone to his reward (for died).", source: "Common Usage" },
      { text: "She is in the family way (for pregnant).", source: "Victorian Usage" },
      { text: "He fell asleep in the Lord (for died).", source: "Biblical Euphemism" },
      { text: "Pushing up daisies (for dead and buried).", source: "Colloquial Expression" },
      { text: "He passed away (for died).", source: "Common Usage" },
      { text: "The final solution (for genocide).", source: "Historical Euphemism, WWII" }
    ],
    category: "Ethos",
    difficulty: "Apprentice",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among tropes for softening harsh expressions" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Figure of faire semblant'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Allan, Keith and Burridge, Kate. Euphemism and Dysphemism (1991)"
    ]
  },
  {
    id: "eustathia",
    name: "Eustathia",
    pronunciation: "yoo-stay-thee-uh",
    definition: "Promise of constancy or resolution. Peacham places this among figures of affirmation, noting it serveth when the speaker declareth his steadfast purpose and unmoveable resolution, thereby strengthening his ethos and assuring his hearers of his fidelity.",
    etymology: "Greek: eustatheia (stability)",
    example: "I am constant as the northern star, of whose true-fixed and resting quality there is no fellow in the firmament.",
    exampleSource: "Julius Caesar, Act 3, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "I will not be moved; I will stand firm.", source: "Classical Rhetoric" },
      { text: "Though he slay me, yet will I trust in him.", source: "Job 13:15 (KJV)" },
      { text: "Come what come may, Time and the hour runs through the roughest day.", source: "Macbeth, Act 1, Scene 3" },
      { text: "I am constant as the northern star.", source: "Julius Caesar, Act 3, Scene 1" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of affirmation and promise" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "exergasia",
    name: "Exergasia",
    pronunciation: "ek-ser-gay-zhuh",
    definition: "Repetition of the same idea, changing the words, to explain or elaborate. Peacham terms this a figure of amplification, noting it serveth when we express the same thing in diverse words, polishing and refining the matter as a workman finisheth his craft, making the sense more clear and forceful.",
    etymology: "Greek: exergasia (working out)",
    example: "What a piece of work is a man! how noble in reason! how infinite in faculty! in form and moving how express and admirable! in action how like an angel! in apprehension how like a god!",
    exampleSource: "Hamlet, Act 2, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "He is dead, departed, gone, no more.", source: "Classical Rhetoric" },
      { text: "She was beautiful, lovely, fair, radiant.", source: "Renaissance Poetry" },
      { text: "The deed is done, accomplished, finished, complete.", source: "Dramatic Rhetoric" },
      { text: "I am weary, exhausted, spent, utterly done.", source: "Poetic Usage" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under figures of amplification as polishing of matter" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "expeditio",
    name: "Expeditio",
    pronunciation: "eks-puh-dish-ee-oh",
    definition: "Listing various possibilities and eliminating all but one. Peacham notes this figure of logic serveth when the orator enumerateth several alternatives and rejecteth each in turn, leaving only one conclusion standing, thereby compelling assent through the process of elimination.",
    etymology: "Latin: expeditio (expedition/arrangement)",
    example: "It must be by his death: and for my part I know no personal cause to spurn at him, but for the general.",
    exampleSource: "Julius Caesar, Act 2, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "Either he lies, or he is mistaken, or he is mad. He does not lie, and he is not mistaken. Therefore he is mad.", source: "Classical Logic" },
      { text: "If it be not now, yet it will come: the readiness is all.", source: "Hamlet, Act 5, Scene 2" },
      { text: "He could not swim, nor fly, nor run. Therefore he was taken.", source: "Medieval Narrative" },
      { text: "Not by land, not by sea, but by subtlety.", source: "Cicero" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of reasoning by elimination" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" },
      { author: "Cicero", work: "De Inventione", year: "c. 84 BC" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "exuscitatio",
    name: "Exuscitatio",
    pronunciation: "eks-us-si-tay-she-oh",
    definition: "Stirring up the audience's emotions. Peacham places this among the most powerful figures of pathos, noting it serveth to rouse and awaken the affections of hearers from dullness, moving them to action or strong feeling through vehement speech and urgent exhortation.",
    etymology: "Latin: excitare (to wake up)",
    example: "Friends, Romans, countrymen, lend me your ears!",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    additionalExamples: [
      { text: "Once more unto the breach, dear friends, once more!", source: "Henry V, Act 3, Scene 1" },
      { text: "Awake, arise, or be for ever fall'n!", source: "Milton, Paradise Lost" },
      { text: "Now is the winter of our discontent Made glorious summer.", source: "Richard III, Act 1, Scene 1" },
      { text: "Haste, haste! for succour to King Henry's foes!", source: "Henry VI Part 3, Act 2, Scene 3" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of exclamation and emotional arousal" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  // F
  {
    id: "fable",
    name: "Fable",
    pronunciation: "fay-bul",
    definition: "A short story, typically with animals as characters, conveying a moral. Peacham treats fable as a form of narration most fit for teaching, noting it serveth to instruct the simple by delightful example, clothing wisdom in pleasant tales wherein beasts and other creatures speak and act as men.",
    etymology: "Latin: fabula (story)",
    example: "Aesop's Fables",
    exampleSource: "Classical Tradition",
    additionalExamples: [
      { text: "The Lion and the Mouse teaches that kindness is never wasted.", source: "Aesop (6th century BC)" },
      { text: "The Fox and the Grapes: 'They are probably sour anyway.'", source: "Aesop (6th century BC)" },
      { text: "The Tortoise and the Hare: slow and steady wins the race.", source: "Aesop (6th century BC)" },
      { text: "There was a time when all the body's members rebell'd against the belly.", source: "Coriolanus, Act 1, Scene 1" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Discussed as a form of instructive narration" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Zipes, Jack. The Irresistible Fairy Tale (2012)"
    ]
  },
  // G
  {
    id: "gnome",
    name: "Gnome",
    pronunciation: "nohm",
    definition: "A pithy saying or maxim; a proverb. Peacham places this among figures of sentence, noting it serveth when the orator useth a brief and weighty saying expressing some general truth of life or morals, thereby lending authority and wisdom to his discourse.",
    etymology: "Greek: gnome (opinion/judgment)",
    example: "All that glisters is not gold.",
    exampleSource: "The Merchant of Venice, Act 2, Scene 7",
    additionalExamples: [
      { text: "Brevity is the soul of wit.", source: "Hamlet, Act 2, Scene 2" },
      { text: "The better part of valor is discretion.", source: "Henry IV Part 1, Act 5, Scene 4" },
      { text: "Cowards die many times before their deaths; The valiant never taste of death but once.", source: "Julius Caesar, Act 2, Scene 2" },
      { text: "Pride goeth before destruction, and an haughty spirit before a fall.", source: "Proverbs 16:18 (KJV)" }
    ],
    category: "Ethos",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of sentence as brief moral wisdom" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Aristotle", work: "Rhetoric", year: "c. 350 BC" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  // H
  {
    id: "hendiadys",
    name: "Hendiadys",
    pronunciation: "hen-dy-uh-dis",
    definition: "Use of two words connected by a conjunction, instead of subordinating one to the other, to express a single complex idea. Peacham notes this figure occurreth when we express one thing by two, coupling words of like force with 'and' where grammar would have one modify the other, creating emphasis and rhythmic balance.",
    etymology: "Greek: hen dia duoin (one through two)",
    example: "It is a tale... full of sound and fury.",
    exampleSource: "Macbeth, Act 5, Scene 5",
    additionalExamples: [
      { text: "The slings and arrows of outrageous fortune.", source: "Hamlet, Act 3, Scene 1" },
      { text: "In thunder, lightning, or in rain.", source: "Macbeth, Act 1, Scene 1" },
      { text: "Nice and warm (for nicely warm).", source: "Common Usage" },
      { text: "Law and order (for orderly law).", source: "Political Rhetoric" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of grammatical variation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Servius", work: "Commentary on Virgil", year: "c. 400 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "homeoptoton",
    name: "Homeoptoton (Omoeoptoton)",
    pronunciation: "hoh-mee-op-tuh-ton",
    definition: "Ending the last parts of words with the same syllable or letter (rhyme in prose). Peacham places this among figures of sound and iteration, noting it is a kind of rhyme in prose whereby words of like case endings are placed together, creating a pleasing musical quality that delighteth the ear.",
    etymology: "Greek: homoios (like) + ptotos (fallen/case)",
    example: "In activity commendable, in commonwealth profitable.",
    exampleSource: "Euphues (John Lyly)",
    additionalExamples: [
      { text: "Loving, hoping, trusting, dying.", source: "Classical Rhetoric" },
      { text: "Reading and writing and arithmetic.", source: "Traditional Education" },
      { text: "Singing and dancing and making merry.", source: "Renaissance Drama" },
      { text: "Seeing, believing, understanding, knowing.", source: "Philosophical Rhetoric" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of like endings" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is homeoptoton (omoeoptoton)?", answer: "Homeoptoton (also spelled omoeoptoton, from Greek: homoios, like + ptotos, fallen/case) is the ending of successive words or phrases with the same syllable or inflectional ending — a kind of rhyme in prose. Peacham placed it among figures of sound and iteration, noting it is 'a kind of rhyme in prose whereby words of like case endings are placed together, creating a pleasing musical quality.' John Lyly's euphuistic prose is famous for it: 'In activity commendable, in commonwealth profitable.'" },
      { question: "What is the difference between homeoptoton and homeoteleuton?", answer: "The two figures are closely related — both involve words ending alike. Homeoptoton specifically refers to words sharing the same grammatical case ending (a feature more prominent in Latin and Greek than modern English). Homeoteleuton is the broader term for any words ending with the same sounds or syllables, regardless of grammatical case. In practice, the distinction matters most in classical languages; in English, both terms refer to the repetition of like endings in successive words." },
      { question: "How is homeoptoton different from rhyme?", answer: "Rhyme is the repetition of identical or very similar sounds at the ends of lines in poetry. Homeoptoton is rhyme within prose — the same syllable endings occurring in successive words within a sentence or passage rather than at the ends of poetic lines. It is a figure of prose style that creates musicality without the formal structure of verse. John Lyly used it systematically in Euphues (1578) to create an elaborately musical prose style that was extremely fashionable in the 1580s." },
      { question: "How did homeoptoton influence Elizabethan prose?", answer: "John Lyly's euphuistic style — characterised by elaborate antithesis, alliteration, and homeoptoton — was the dominant prose fashion of the 1580s and directly influenced Shakespeare's early comedies. Characters like Falstaff and Don Armado (Love's Labour's Lost) parody the euphuistic style, using exaggerated homeoptoton and antithesis for comic effect. The figure became associated with affectation and over-decoration, and its decline was part of a broader move toward plainer prose." },
      { question: "How do you identify homeoptoton in a text?", answer: "Look for successive words ending with the same syllable or cluster of letters, particularly gerunds (-ing), adjectives (-ful, -less, -ous), adverbs (-ly), or participial endings (-ed, -ing). In modern English, a run of -ing words in close succession ('running, jumping, leaping') creates homeoptoton. The key test: do the like endings create a musical effect, and is this clearly deliberate rather than accidental? If the passage sounds almost like verse in its regularity of endings, homeoptoton is at work." }
    ]
  },
  {
    id: "homeoteleuton",
    name: "Homeoteleuton",
    pronunciation: "hoh-mee-oh-tel-yoo-ton",
    definition: "A series of words with the same or similar endings. Peacham treats this as closely related to Homeoptoton, noting it serveth when several words end alike, whether in the same syllable or similar sound, creating harmony and emphasis that fixeth the matter in memory.",
    etymology: "Greek: homoios (like) + teleute (ending)",
    example: "I have neither wit, nor words, nor worth, action, nor utterance, nor the power of speech.",
    exampleSource: "Julius Caesar, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "With devotion, attention, and dedication.", source: "Classical Oratory" },
      { text: "Charity, purity, humility.", source: "Religious Rhetoric" },
      { text: "Living, loving, leaving, grieving.", source: "Poetic Usage" },
      { text: "Reading, writing, reckoning.", source: "Renaissance Education" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of similar word endings" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "homonymia",
    name: "Homonymia",
    pronunciation: "hoh-moh-nim-ee-uh",
    definition: "Words having the same sound but different meanings (Homonyms). Peacham discusses this among matters of ambiguity, noting that such words of like sound but diverse signification may be employed for witty effect or may cause confusion if the speaker be not careful to make his meaning plain.",
    etymology: "Greek: homos (same) + onoma (name)",
    example: "Bark (of a tree) / Bark (of a dog)",
    exampleSource: "Grammar",
    additionalExamples: [
      { text: "Bear (animal) / Bear (to carry).", source: "English Grammar" },
      { text: "Lead (metal) / Lead (to guide).", source: "English Grammar" },
      { text: "Lie (recline) / Lie (falsehood).", source: "English Grammar" },
      { text: "Grave (serious) / Grave (tomb).", source: "Romeo and Juliet, Act 3, Scene 1" }
    ],
    category: "Grammar",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Discussed in relation to ambiguity and wordplay" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "horismos",
    name: "Horismos",
    pronunciation: "hoh-riz-mos",
    definition: "Defining a term by stating what it is not. Peacham relates this to figures of definition, noting it serveth when we declare the nature of a thing by denial, excluding what it is not, thereby sharpening the understanding of what it truly is through the process of negation.",
    etymology: "Greek: horismos (marking out/definition)",
    example: "It is not a bird, it is not a plane...",
    exampleSource: "Superman radio series (1940s)",
    additionalExamples: [
      { text: "Charity is not jealousy, charity is not puffed up.", source: "1 Corinthians 13:4 (KJV, adapted)" },
      { text: "A friend is not one who flatters, not one who deceives.", source: "Classical Philosophy" },
      { text: "Virtue is not wealth, virtue is not power.", source: "Aristotle, Nicomachean Ethics" },
      { text: "Love is not love which alters when it alteration finds.", source: "Sonnet 116" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of definition by negation" },
      { author: "Aristotle", work: "Topics", year: "c. 350 BC" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "hypallage",
    name: "Hypallage",
    pronunciation: "hy-pal-uh-jee",
    definition: "Transferred epithet: an adjective grammatically modifies a noun other than the one it logically describes. Peacham notes this interchange of attribution serveth when we transfer an adjective from its proper subject to another in the same clause, creating a poetic displacement that enricheth expression and engageth the reader's imagination.",
    etymology: "Greek: hypallage (interchange)",
    example: "The ploughman homeward plods his weary way.",
    exampleSource: "Gray, Elegy Written in a Country Churchyard ('weary' describes the ploughman, not the way)",
    additionalExamples: [
      { text: "I spent sleepless nights worrying.", source: "Common Usage" },
      { text: "Angry crowns have threatened war.", source: "Classical Rhetoric" },
      { text: "He smoked a thoughtful cigarette.", source: "Literary Usage" },
      { text: "She gave him a nervous smile.", source: "Common Usage" },
      { text: "The sun looked down from smiling skies.", source: "Poetic Usage" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of grammatical transference" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "hyperbaton",
    name: "Hyperbaton",
    alsoKnownAs: "Unusual Word Order",
    pronunciation: "hy-pur-buh-ton",
    definition: "Separation of words which belong together, often to emphasize the first of the separated words or to create a certain rhythm. Peacham places this among figures of order, noting it serveth when words are transposed from their natural position, either for emphasis, for metre, or to add weight and gravity to speech, though he warneth against excess lest it obscure the sense.",
    etymology: "Greek: hyperbatos (transposed)",
    example: "Size matters not. Look at me. Judge me by my size, do you?",
    exampleSource: "Yoda, The Empire Strikes Back",
    additionalExamples: [
      { text: "Ask not what your country can do for you—ask what you can do for your country.", source: "John F. Kennedy" },
      { text: "Bloody thou art; bloody will be thy end.", source: "Shakespeare, Richard III" },
      { text: "Bright as the sun, her eyes the gazers strike.", source: "Alexander Pope, The Rape of the Lock" },
      { text: "Object there was none. Passion there was none.", source: "Edgar Allan Poe, The Tell-Tale Heart" },
      { text: "Talent, Mr. Micawber has; capital, Mr. Micawber has not.", source: "Charles Dickens, David Copperfield" },
      { text: "Sweet is the night air.", source: "Shakespeare, Romeo and Juliet" },
      { text: "Much to learn, you still have.", source: "Yoda, Star Wars" },
      { text: "Hard to see, the dark side is.", source: "Yoda, Star Wars" },
      { text: "A long time ago, in a galaxy far, far away.", source: "Opening crawl of Star Wars" },
      { text: "Him the Almighty Power Hurled headlong flaming.", source: "Milton, Paradise Lost" },
      { text: "This is the forest primeval.", source: "Longfellow, Evangeline" },
      { text: "Arms and the man I sing.", source: "Virgil, Aeneid" },
      { text: "Never have I seen such beauty.", source: "Classical Usage" },
      { text: "For the future, I must plan.", source: "Classical Usage" },
      { text: "Wise you are, young one.", source: "Yoda, Star Wars" },
      { text: "Made the decision, I have.", source: "Yoda, Star Wars" },
      { text: "In the night sky shimmer the stars.", source: "Ralph Waldo Emerson" },
      { text: "Beautiful is the world when viewed with love.", source: "Classical Rhetoric" },
      { text: "Eager for adventure, the young boy was.", source: "Classical Rhetoric" },
      { text: "Some rise by sin, and some by virtue fall.", source: "Measure for Measure, Act 2, Scene 1" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of transposition and order" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Trespasser'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "hyperbole",
    name: "Hyperbole",
    alsoKnownAs: "Exaggeration",
    pronunciation: "hy-pur-buh-lee",
    definition: "Exaggeration for emphasis or for rhetorical effect. Peacham places this among tropes of moderation and excess, noting it serveth when the truth is not great enough to represent the matter, and we enlarge it beyond bounds to move wonder in the hearer.",
    etymology: "Greek: hyper (over) + ballein (to throw)",
    example: "Will all great Neptune's ocean wash this blood Clean from my hand?",
    exampleSource: "Macbeth, Act 2, Scene 2",
    additionalExamples: [
      { text: "I loved Ophelia: forty thousand brothers Could not, with all their quantity of love, Make up my sum.", source: "Hamlet, Act 5, Scene 1" },
      { text: "All the perfumes of Arabia will not sweeten this little hand.", source: "Macbeth, Act 5, Scene 1" },
      { text: "Not all the water in the rough rude sea Can wash the balm off from an anointed king.", source: "Richard II, Act 3, Scene 2" },
      { text: "A thousand ships were launched for Helen's face.", source: "Doctor Faustus, Marlowe" },
      { text: "Will all great Neptune's ocean wash this blood clean from my hand?", source: "Macbeth, Act 2, Scene 2" },
      { text: "I'll love you till China and Africa meet", source: "W.H. Auden, As I Walked Out One Evening" },
      { text: "Old Marley was as dead as a door-nail", source: "A Christmas Carol, Stave 1" },
      { text: "If he be Mr Hyde, I shall be Mr Seek", source: "The Strange Case of Dr Jekyll and Mr Hyde, Chapter 2" },
      { text: "I am a man more sinned against than sinning", source: "King Lear, Act 3, Scene 2" }
    ],
    category: "Pathos",
    difficulty: "Apprentice",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed under Tropes of Sentences" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Overreacher' or 'Loud Liar'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "hypophora",
    name: "Hypophora",
    alsoKnownAs: "Question and Answer",
    pronunciation: "hy-pof-er-uh",
    definition: "Raising a question and then immediately answering it. Peacham places this among the figures of reasoning, noting it serveth when the orator propoundeth a question and forthwith answereth it himself, thereby anticipating objections and guiding the hearer's understanding.",
    etymology: "Greek: hypo (under) + pherein (to carry)",
    example: "What is honor? A word. What is in that word honor? What is that honor? Air.",
    exampleSource: "Henry IV Part 1, Act 5, Scene 1",
    additionalExamples: [
      { text: "Who is here so vile that will not love his country? If any, speak; for him have I offended.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "What is a man, If his chief good and market of his time Be but to sleep and feed?", source: "Hamlet, Act 4, Scene 4" },
      { text: "What is our life? A play of passion.", source: "Walter Raleigh, What is Our Life?" },
      { text: "The quality of mercy is not strained; It droppeth as the gentle rain from heaven.", source: "The Merchant of Venice, Act 4, Scene 1" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of reasoning and confirmation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ],
    faqs: [
      { question: "What is hypophora?", answer: "Hypophora is the figure of raising a question and then immediately answering it yourself. Peacham placed it among the figures of reasoning, noting it 'serveth when the orator propoundeth a question and forthwith answereth it himself, thereby anticipating objections and guiding the hearer's understanding.' Falstaff's 'What is honour? A word.' (Henry IV Part 1) raises the question that his cowardice raises and answers it with deliberate deflation." },
      { question: "What is the difference between hypophora and erotema (rhetorical question)?", answer: "A rhetorical question expects no answer — the answer is either obvious or deliberately withheld: 'If you prick us, do we not bleed?' Hypophora raises a question and then provides the answer itself. The difference is in the speaker's role: erotema leaves the question open (relying on the audience to supply the obvious answer); hypophora controls both question and answer, guiding the audience to the conclusion the speaker wants them to reach." },
      { question: "Why is hypophora persuasive?", answer: "By asking the question, the speaker seems to anticipate and address potential objections before they are raised. This creates an impression of intellectual thoroughness and confidence. The speaker who answers their own questions appears to have considered all angles. Antony's 'Who is here so vile that will not love his country? If any, speak; for him have I offended' (Julius Caesar) uses hypophora to neutralise objection: the question frames dissent as vileness." },
      { question: "How is hypophora used in Hamlet?", answer: "'What is a man, If his chief good and market of his time Be but to sleep and feed? A beast, no more' (Hamlet, Act 4, Scene 4) is hypophora at its most philosophical. The question challenges Hamlet's inaction; the answer condemns it. The figure allows Hamlet to conduct an internal argument, with both question and answer serving his self-reproach. Hypophora structures the soliloquy as a debate the speaker holds with himself." },
      { question: "How do you analyse hypophora in an A-Level essay?", answer: "Identify the question and the answer, then ask what the answer does. Does it genuinely address the question, or does it foreclose it? Does it seem authoritative or does it reveal the speaker's limitations? Falstaff's 'What is honour? A word' is self-serving — the answer is designed to justify his cowardice. Hamlet's answer to 'What is a man?' condemns himself. The content of the answer reveals the speaker's values and agenda as much as the question does." }
    ]
  },
  {
    id: "hypozeuxis",
    name: "Hypozeuxis",
    pronunciation: "hy-poh-zook-sis",
    definition: "Each clause in a series has its own verb, rather than sharing one verb across clauses (opposite of Zeugma). Peacham notes this figure giveth to every clause its own verb, making each member complete in itself, which addeth weight and deliberation to the sentence.",
    etymology: "Greek: hypo (under) + zeugnynai (to yoke)",
    example: "Caesar conquered, Pompey fled, Brutus despaired.",
    exampleSource: "Roman History",
    additionalExamples: [
      { text: "The sun rises, the moon sets, the stars shine.", source: "Classical Rhetoric" },
      { text: "The father builds, the son inherits, the grandson squanders.", source: "Traditional Proverb" },
      { text: "He came early, she arrived late, they departed together.", source: "Grammatical Example" },
      { text: "Some rise by sin, and some by virtue fall.", source: "Measure for Measure, Act 2, Scene 1" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of construction, opposite to Zeugma" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "hysteron_proteron",
    name: "Hysteron Proteron",
    pronunciation: "his-ter-on pro-ter-on",
    definition: "Disorder of time: putting the cart before the horse. Peacham lists this among figures of disorder, noting it is when that which should follow is set before, either for emphasis or to create a striking effect upon the hearer's imagination.",
    etymology: "Greek: hysteron (later) + proteron (earlier)",
    example: "Th' Antoniad, the Egyptian admiral, With all their sixty, fly and turn the rudder.",
    exampleSource: "Antony and Cleopatra, Act 3, Scene 10",
    additionalExamples: [
      { text: "Let us die, and rush into the heart of the fight.", source: "Virgil, Aeneid" },
      { text: "Put on your shoes and socks.", source: "Common Usage" },
      { text: "I am dead, Horatio; wretched queen, adieu!", source: "Hamlet, Act 5, Scene 2" },
      { text: "Mort and damnation! The enemy approaches.", source: "Classical Drama" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of disorder in time" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Preposterous'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  // I
  {
    id: "icon",
    name: "Icon",
    pronunciation: "eye-kon",
    definition: "A figure of comparison that creates a vivid likeness of something — a person, creature, object, or concept — by holding it up against an explicit image. Where a plain simile draws a passing comparison, Icon paints a portrait: the image is sustained, sensory, and designed to fix the subject in the reader's imagination. Puttenham calls it 'resemblance by imagerie' — the imagerie is the point, not the subject. A lion can be iconic (its power evoked by comparing it to a thunderstorm); a city can be iconic (its ruin compared to a fallen giant); a character can be iconic (their grace compared to a swan upon water). Peacham notes it serveth to set forth a lively image before the eyes of the hearer, making whatever is described more vivid and memorable than plain description could achieve.",
    etymology: "Greek: eikon (image, likeness) — the same root as 'icon' in the modern sense of a symbolic image",
    example: "I saw young Harry, with his beaver on, his cuisses on his thighs, gallantly armed, rise from the ground like feathered Mercury.",
    exampleSource: "Henry IV Part 1, Act 4, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "His face was like the sun shining in all its brilliance.", source: "Revelation 1:16 (KJV)" },
      { text: "She walked in beauty, like the night of cloudless climes and starry skies.", source: "Lord Byron, 'She Walks in Beauty' (1814)" },
      { text: "He was like a lion in his valour, and like a bear in his strength.", source: "Classical Rhetoric" },
      { text: "She stood like Patience on a monument, smiling at grief.", source: "Twelfth Night, Act 2, Scene 4 (Shakespeare)" },
      { text: "The old man sat like a broken monument, weathered and unmovable.", source: "Dickens, Bleak House" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Defines icon as resemblance by imagery, a portrait of a person through comparison" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Terms it 'resemblance by imagerie'" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550", note: "Listed as 'icon,' 'imago,' 'image'" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Burton, Gideon O. Silva Rhetoricae, Brigham Young University"
    ],
    faqs: [
      { question: "What is Icon as a rhetorical figure?", answer: "Icon (from Greek eikon, meaning image or likeness) is a figure that creates a vivid portrait of something — a person, animal, object, or idea — through an explicit comparison. Instead of describing the subject directly, the writer holds it up against a striking image so the reader sees it through that likeness. The goal is not just to compare but to make the subject visible and memorable." },
      { question: "How is Icon different from a simile?", answer: "A simile draws a quick comparison to illustrate a point. Icon goes further — it sustains the image long enough to paint a likeness. Where a simile might say 'he was brave as a lion,' Icon would build out the comparison so the lion's qualities transfer fully onto the subject, creating a vivid picture rather than just a passing parallel." },
      { question: "Can Icon describe things other than people?", answer: "Yes. Icon applies to anything — a person, a creature, a place, or a concept. A lion's ferocity can be made iconic by comparing it to a thunderstorm; a city's ruin can be made iconic by comparing it to a fallen giant. The figure is about creating a symbolic image, not about the type of subject." },
      { question: "How is Icon used in GCSE English analysis?", answer: "When a writer uses an extended, vivid comparison to fix something in the reader's imagination — a character compared to a force of nature, a creature compared to something symbolic, a place compared to a human state — that is likely Icon. In your analysis, identify the image chosen and explain why the writer selected it: what qualities does it transfer, and what effect does it have on the reader?" },
      { question: "Can Icon appear in non-fiction or speeches?", answer: "Yes. Orators frequently use Icon to make abstract ideas or people vivid. Describing a nation as 'a lion in winter' or a leader as 'a voice like a trumpet in the darkness' are both examples of Icon — the comparison creates a symbolic image that persuades and stays with the audience." }
    ]
  },
  {
    id: "inclusio",
    name: "Inclusio",
    pronunciation: "in-kloo-zee-oh",
    definition: "Beginning and ending a passage with the same word or phrase (Epanalepsis at a larger scale). Peacham treats this under figures of repetition, noting how the return to the opening words encloseth the speech as with a ring, giving it unity and completeness.",
    etymology: "Latin: inclusio (enclosure)",
    example: "Praise ye the Lord... Praise ye the Lord.",
    exampleSource: "Psalm 150 (KJV) — opens and closes with 'Hallelujah'",
    additionalExamples: [
      { text: "The Lord is my shepherd... I will dwell in the house of the Lord for ever.", source: "Psalm 23 (KJV) — begins and ends with 'the Lord'" },
      { text: "Rejoice in the Lord always: and again I say, Rejoice.", source: "Philippians 4:4 (KJV)" },
      { text: "Bless the Lord, O my soul... Bless the Lord, O my soul.", source: "Psalm 103 (KJV)" },
      { text: "O Lord our Lord, how excellent is thy name in all the earth!", source: "Psalm 8 (KJV) — identical opening and closing verse" },
      { text: "It was the best of times, it was the worst of times... it is a far, far better thing that I do.", source: "A Tale of Two Cities, Dickens (novel-length inclusio)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to Epanalepsis under figures of repetition" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Bullinger, E.W. Figures of Speech Used in the Bible (1898)"
    ],
    faqs: [
      { question: "What is inclusio?", answer: "Inclusio (from Latin: enclosure) is the repetition of a word or phrase at both the beginning and the end of a passage, enclosing the text like a ring or a frame. Peacham noted how this return to the opening words 'giveth unity and completeness' to the speech. The most famous Biblical example is Psalm 8, which opens and closes with the identical line: 'O Lord our Lord, how excellent is thy name in all the earth!'" },
      { question: "How is inclusio different from epanalepsis?", answer: "Epanalepsis repeats a word within a single clause or sentence: 'Rejoice in the Lord always: and again I say, Rejoice' (Philippians 4:4). Inclusio operates at a larger structural scale — it frames an entire passage, section, or even a whole work by returning to its opening at the close. Think of it as epanalepsis scaled up: one is a figure of a sentence, the other is a figure of a whole passage." },
      { question: "What is the effect of inclusio on a reader or listener?", answer: "Inclusio creates a sense of completeness, circularity, and inevitability. When the end echoes the beginning, the reader feels that the passage has arrived somewhere — that the journey was purposeful and the destination always implied. In the Psalms, this circularity reinforces the theme of returning to God. In narrative, it can suggest that a character has come full circle, or that a theme has been fully resolved." },
      { question: "Can inclusio span an entire novel or play?", answer: "Yes — large-scale inclusio appears throughout literature. A Christmas Carol begins with the declaration that Marley is dead and ends with Scrooge's transformation, but the motif of death and renewal frames the entire novella. Some critics read King Lear as an inclusio of suffering — the play opens with a family breaking apart and closes with the same broken family, though transformed by what they have endured." },
      { question: "How do you identify inclusio in a text?", answer: "Read the opening and closing of the passage and look for repeated words, phrases, or images. The key is that the repetition is structural — it acts as a frame rather than merely being close together. Ask: does the end feel like a return to the beginning? Does the repetition create a sense of completion or circular closure? If so, it is likely inclusio." }
    ]
  },
  {
    id: "incrementum",
    name: "Incrementum",
    pronunciation: "in-kruh-men-tum",
    definition: "Argumentative climax; ordering arguments from weakest to strongest. Peacham places this among figures of amplification, noting it is a form of Climax whereby the orator ascendeth by degrees from lesser to greater matters, building to a powerful conclusion.",
    etymology: "Latin: incrementum (growth)",
    example: "Some are born great, some achieve greatness, and some have greatness thrust upon 'em.",
    exampleSource: "Twelfth Night, Act 2, Scene 5 (Shakespeare)",
    additionalExamples: [
      { text: "It is not enough to be innocent; one must appear innocent; one must be known to be innocent.", source: "Cicero" },
      { text: "First they ignore you, then they laugh at you, then they fight you, then you win.", source: "Classical Rhetoric" },
      { text: "He came, he saw, he conquered.", source: "Julius Caesar (Historical)" },
      { text: "I asked, I pleaded, I demanded, I commanded.", source: "Classical Oratory" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of amplification, related to Climax" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "interrogatio",
    name: "Interrogatio",
    pronunciation: "in-ter-uh-gah-she-oh",
    definition: "Rhetorical question aimed at proving a point. Peacham notes this figure is most powerful in argument, for it demandeth an answer which the hearer must supply in his own mind, thereby compelling assent more forcibly than direct assertion.",
    etymology: "Latin: interrogare (to ask)",
    example: "Who is here so base that would be a bondman?",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    additionalExamples: [
      { text: "How long, O Catiline, will you abuse our patience?", source: "Cicero, First Catilinarian Oration" },
      { text: "If you prick us, do we not bleed? If you tickle us, do we not laugh?", source: "The Merchant of Venice, Act 3, Scene 1" },
      { text: "What is man, that thou art mindful of him?", source: "Psalm 8:4 (KJV)" },
      { text: "Wherefore rejoice? What conquest brings he home?", source: "Julius Caesar, Act 1, Scene 1" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of questioning" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Questioner'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "irony",
    name: "Irony",
    pronunciation: "eye-ruh-nee",
    definition: "Expression of something which is contrary to the intended meaning. Peacham notes this figure speaketh one thing and meaneth the contrary, whether in mockery or in grave reproof, and is most powerful when delivered with a certain countenance and tone.",
    etymology: "Greek: eironeia (dissimulation)",
    example: "And Brutus is an honorable man.",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    additionalExamples: [
      { text: "Yet Brutus says he was ambitious; And Brutus is an honourable man.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "I am not bound to please thee with my answers.", source: "The Merchant of Venice, Act 4, Scene 1" },
      { text: "O wonderful son, that can so astonish a mother!", source: "Hamlet, Act 3, Scene 2" },
      { text: "A fine volley of words, gentlemen, and quickly shot off.", source: "Two Gentlemen of Verona, Act 2, Scene 4" },
      { text: "Honest Iago", source: "Othello (Dramatic Irony - Iago is anything but honest)" },
      { text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.", source: "Jane Austen, Pride and Prejudice (1813)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed under Tropes of Sentences as 'Ironia'" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the dry mock'" },
      { author: "Cicero", work: "De Oratore", year: "55 BC" }
    ],
    modernReferences: [
      "Booth, Wayne C. A Rhetoric of Irony (1974)",
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is irony?", answer: "Irony is the expression of something that is contrary to the intended meaning — saying one thing while meaning another, often to mock, expose, or reveal a gap between appearance and reality. Peacham noted it 'speaketh one thing and meaneth the contrary, whether in mockery or in grave reproof.' Antony's 'And Brutus is an honourable man' (Julius Caesar) is irony's masterclass: the word 'honourable' becomes a weapon, each repetition cutting deeper." },
      { question: "What are the main types of irony?", answer: "Verbal irony: a statement that means the opposite of what it says ('Oh great, another problem'). Dramatic irony: the audience knows something a character does not — 'honest Iago' is dramatically ironic because we know Iago is the most dishonest character in the play. Situational irony: an outcome that is the opposite of what was expected or intended. Socratic irony: feigning ignorance to expose another's false certainty. Peacham's ironia covers primarily verbal irony." },
      { question: "What is the most famous example of irony in Shakespeare?", answer: "Antony's funeral oration in Julius Caesar (Act 3, Scene 2) is the richest sustained irony in English literature. 'Brutus is an honourable man' is repeated seven times, and each repetition empties the word of its meaning as Antony accumulates evidence against Brutus. The surface says honour; the structure says murder and betrayal. By the seventh repetition, the crowd — and the audience — has completely inverted the word's meaning." },
      { question: "How do you explain the effect of irony in GCSE English?", answer: "Identify the gap between what is said and what is meant, and explain what that gap reveals. In Antony's speech, the irony reveals Brutus's hypocrisy — the gap between his public reputation for honour and his private action of stabbing Caesar. The effect on the audience is to make them feel superior to the naive characters who take the words at face value, while sharing in the speaker's knowing condemnation. Irony creates intimacy between speaker and audience at the expense of a third party." },
      { question: "What is dramatic irony and how does it work in Othello?", answer: "Dramatic irony occurs when the audience knows something the character does not. In Othello, the audience knows from Act 1 that Iago is a villain plotting Othello's destruction. Every time Othello calls Iago 'honest Iago' or relies on him as his most trusted adviser, the dramatic irony is excruciating — we know the trust is entirely misplaced. The gap between Othello's perception and our knowledge generates the play's tragic tension." }
    ]
  },
  // K
  {
    id: "kenning",
    name: "Kenning",
    pronunciation: "ken-ing",
    definition: "A metaphorical compound word or phrase used as a synonym for a common noun. Though this figure derives from Old Norse and Anglo-Saxon poetic tradition rather than classical rhetoric, it relates to Peacham's treatment of Periphrasis, wherein a thing is described by its attributes rather than named directly.",
    etymology: "Old Norse: kenna (to know/perceive)",
    example: "Whale-road (sea); Battle-sweat (blood)",
    exampleSource: "Beowulf (Old English Tradition)",
    additionalExamples: [
      { text: "Sky-candle (sun); bone-house (body).", source: "Beowulf" },
      { text: "Ring-giver (king); word-hoard (vocabulary).", source: "Old English Poetry" },
      { text: "Swan-road (sea); war-shirt (armor).", source: "Anglo-Saxon Poetry" },
      { text: "Helmet-bearer (warrior); mead-hall (banquet hall).", source: "Germanic Tradition" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related concept in Periphrasis" },
      { author: "Snorri Sturluson", work: "Prose Edda", year: "c. 1220", note: "Principal source for kenning terminology" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Brodeur, Arthur. The Art of Beowulf (1959)"
    ],
    faqs: [
      { question: "What is a kenning?", answer: "A kenning is a metaphorical compound word or phrase used as a synonym for a common noun in Old English and Old Norse poetry. Instead of saying 'sea', an Anglo-Saxon poet might write 'whale-road'; instead of 'sword', 'battle-light'; instead of 'body', 'bone-house'. The kenning describes the thing through one of its characteristic relationships or functions, creating a compressed metaphor that rewards the reader's imagination." },
      { question: "Where do kennings come from?", answer: "Kennings are a defining feature of Old Norse and Old English (Anglo-Saxon) verse. The word comes from Old Norse 'kenna' meaning to know or perceive. They were used extensively in Beowulf, the Eddas, and the Skaldic poetry of medieval Scandinavia. They served both as ornamental figures and as practical tools for bards, helping them fill alliterative requirements while maintaining the dignity of elevated poetic diction." },
      { question: "What are the most famous kennings from Beowulf?", answer: "Beowulf is the richest source of kennings in English literature. 'Whale-road' (hronrād) means the sea; 'ring-giver' (beaga brytta) means a king or lord; 'bone-house' (bānhūs) means the human body; 'sky-candle' (heofoncandel) means the sun; 'battle-sweat' (heaþoswāt) means blood. Each kenning compresses a small metaphor into a compound that describes the thing through one of its essential relationships." },
      { question: "How is a kenning different from a metaphor?", answer: "A metaphor makes a direct comparison or identification: 'Juliet is the sun.' A kenning is a compound word or hyphenated phrase that replaces the noun entirely: 'sky-candle' — the noun 'sun' is not mentioned. The kenning is also typically formulaic and drawn from a conventional stock of compounds, whereas literary metaphors tend to be original. Kennings are embedded in the language of a tradition; metaphors are created by individual writers." },
      { question: "Are kennings still used in modern English?", answer: "Many familiar compound words began as kennings or kenning-like formations: 'bookworm', 'landlord', 'heartbreak', 'daydream', 'roadkill'. Modern coinages like 'smartphone', 'eyebrow', and 'doorstep' follow the same compound logic. Hip-hop culture revives the kenning tradition in elaborate compound epithets. The kenning's underlying impulse — naming things through their essential relationships — is deeply embedded in the English language." }
    ]
  },
  // L
  {
    id: "litotes",
    name: "Litotes",
    alsoKnownAs: "Understatement",
    pronunciation: "ly-tuh-teez",
    definition: "Understatement, for intensification, by denying the contrary of the thing being affirmed. Peacham places this among figures of diminution, noting it expresseth much by seeming to say little, affirming a thing by denying its contrary, as when we say 'not unwise' for 'very wise'.",
    etymology: "Greek: litos (plain, small)",
    example: "I am not gamesome. I do lack some part of that quick spirit that is in Antony.",
    exampleSource: "Julius Caesar, Act 1, Scene 2",
    additionalExamples: [
      { text: "You'll like this — not a lot, but you'll like it.", source: "Paul Daniels, The Paul Daniels Magic Show" },
      { text: "He is no fool who gives what he cannot keep to gain what he cannot lose.", source: "Jim Elliot" },
      { text: "I was not born yesterday.", source: "Common Expression" },
      { text: "It is no small thing to cross the ocean.", source: "Classical Rhetoric" },
      { text: "Not bad, not bad at all.", source: "Common Understatement" },
      { text: "I am not unmindful that some of you have come here out of great trials and tribulations.", source: "Martin Luther King Jr., I Have a Dream (1963)" },
      { text: "It is no small thing when they, who are so fresh from God, love us.", source: "Charles Dickens, The Old Curiosity Shop (1841)" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of diminution" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ],
    faqs: [
      { question: "What is litotes?", answer: "Litotes (from Greek: litos, plain or small) is understatement achieved by denying the contrary — affirming something by negating its opposite. Peacham placed it among figures of diminution, noting it 'expresseth much by seeming to say little.' 'Not unwise' means 'very wise'; 'not unmoved' means 'deeply moved.' The double negative creates emphasis rather than cancellation — the understatement draws attention to the thing being understated." },
      { question: "What is the difference between litotes and understatement?", answer: "Understatement is the broader term — saying less than the situation warrants to create irony or emphasis. Litotes is the specific mechanism of understatement through double negative: not + negative adjective. 'It's not the end of the world' is understatement; 'it is not nothing' is litotes. All litotes is understatement, but not all understatement is litotes. In practice the terms are often used interchangeably, but litotes has the specific double-negative structure." },
      { question: "How is litotes used in everyday English?", answer: "Litotes is embedded throughout everyday speech: 'not bad' for good, 'not unhappy' for pleased, 'not without reason' for justifiably, 'no small achievement' for a major accomplishment. British English in particular favours litotic understatement as a mode of politeness and irony — 'not entirely satisfied' is a complaint; 'not unimpressed' is high praise. The figure allows speakers to acknowledge something positive while maintaining an appearance of restraint." },
      { question: "What are famous literary examples of litotes?", answer: "MLK's 'I am not unmindful that some of you have come here out of great trials and tribulations' (I Have a Dream, 1963) uses litotes to acknowledge suffering with measured gravity. Dickens's 'It is no small thing when they, who are so fresh from God, love us' (The Old Curiosity Shop) understates divine freshness to magnify the wonder of children's love. Both gain emotional force from the restraint — what is not said fully feels more significant than what is directly stated." },
      { question: "How do you analyse litotes in an A-Level essay?", answer: "Identify the double negative and explain what the positive statement would have been. Then ask why the writer chose understatement rather than direct assertion. The restraint of litotes often signals either irony (the reality is much more extreme than stated) or extreme emotion under control (the speaker cannot say the full thing directly). 'Not unmoved' from someone who has witnessed catastrophe says more about the enormity of their feeling than 'devastated' would." }
    ]
  },
  // M
  {
    id: "macrologia",
    name: "Macrologia",
    pronunciation: "mak-roh-loh-jee-uh",
    definition: "Long-winded speech; unnecessary detail. Peacham warns against this vice, noting it is a tedious manner of speech that wearies the hearer with superfluous words, though he acknowledges it may be used deliberately for comic effect, as Shakespeare employs it through Polonius.",
    etymology: "Greek: makros (long) + logos (speech)",
    example: "My liege, and madam, to expostulate What majesty should be, what duty is, Why day is day, night night, and time is time, Were nothing but to waste night, day and time. Therefore, since brevity is the soul of wit, And tediousness the limbs and outward flourishes, I will be brief: your noble son is mad.",
    exampleSource: "Polonius, Hamlet, Act 2, Scene 2 (ironically verbose while claiming brevity)",
    additionalExamples: [
      { text: "This above all: to thine own self be true, And it must follow, as the night the day, Thou canst not then be false to any man.", source: "Polonius, Hamlet, Act 1, Scene 3" },
      { text: "Neither a borrower nor a lender be; For loan oft loses both itself and friend, And borrowing dulls the edge of husbandry.", source: "Polonius, Hamlet, Act 1, Scene 3" },
      { text: "The best actors in the world, either for tragedy, comedy, history, pastoral, pastoral-comical, historical-pastoral, tragical-historical, tragical-comical-historical-pastoral...", source: "Polonius, Hamlet, Act 2, Scene 2" },
      { text: "Beware of entrance to a quarrel, but being in, bear't that the opposed may beware of thee.", source: "Polonius, Hamlet, Act 1, Scene 3" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among vices of speech" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "martyria",
    name: "Martyria",
    pronunciation: "mar-tir-ee-uh",
    definition: "Confirming something by one's own experience. Peacham places this among figures of confirmation, noting it serveth to establish credibility when the speaker beareth witness from his own knowledge and experience, thereby making his testimony more compelling.",
    etymology: "Greek: martyria (testimony)",
    example: "I speak not to disprove what Brutus spoke, but here I am to speak what I do know.",
    exampleSource: "Julius Caesar, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "That which we have seen and heard declare we unto you.", source: "1 John 1:3 (KJV)" },
      { text: "I have seen tempests, when the scolding winds Have rived the knotty oaks.", source: "Julius Caesar, Act 1, Scene 3" },
      { text: "I myself have experienced this hardship.", source: "Cicero, Pro Archia" },
      { text: "Mine eyes have seen the glory of the coming of the Lord.", source: "Julia Ward Howe, Battle Hymn" }
    ],
    category: "Ethos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of confirmation and testimony" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "meiosis",
    name: "Meiosis",
    alsoKnownAs: "Deliberate Understatement",
    pronunciation: "my-oh-sis",
    definition: "Understatement to lessen the importance of something. Peacham places this among figures of diminution, noting it is the contrary of Hyperbole, wherein we make a thing less than it is, either to express modesty, to make light of danger, or to diminish an adversary.",
    etymology: "Greek: meiosis (lessening)",
    example: "A scratch, a scratch; marry, 'tis enough.",
    exampleSource: "Romeo and Juliet, Act 3, Scene 1",
    additionalExamples: [
      { text: "I have a trifle of a headache. (for a severe migraine)", source: "Common Understatement" },
      { text: "The climate is a bit warm in summer. (in the desert)", source: "Rhetorical Understatement" },
      { text: "'Tis but a flesh wound.", source: "Classical Rhetoric" },
      { text: "We've had a spot of bother. (for a disaster)", source: "British Understatement" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of diminution, opposite to Hyperbole" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Disabler'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "membrum",
    name: "Membrum",
    pronunciation: "mem-brum",
    definition: "A clause or phrase that forms part of a larger period. Peacham notes this term from classical rhetoric, wherein the period is divided into its members or cola, each being a distinct part that contributes to the whole, as limbs make up the body.",
    etymology: "Latin: membrum (limb)",
    example: "To be, or not to be...",
    exampleSource: "Hamlet, Act 3, Scene 1",
    additionalExamples: [
      { text: "Friends, Romans, countrymen, lend me your ears...", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "The quality of mercy is not strained...", source: "The Merchant of Venice, Act 4, Scene 1" },
      { text: "Now is the winter of our discontent...", source: "Richard III, Act 1, Scene 1" },
      { text: "In the beginning was the Word...", source: "John 1:1 (KJV)" }
    ],
    category: "Grammar",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Discussed in relation to sentence structure" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" },
      { author: "Cicero", work: "De Oratore", year: "55 BC" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "mempsis",
    name: "Mempsis",
    alsoKnownAs: "Complaint",
    pronunciation: "memp-sis",
    definition: "A complaint or expression of grievance against injuries or unkindness. Peacham places this among figures of affection, noting it serveth when the speaker lamenteth and complaineth of wrongs done unto him, moving the hearer to pity and indignation against the offender.",
    etymology: "Greek: mempsis (blame/complaint)",
    example: "How sharper than a serpent's tooth it is To have a thankless child!",
    exampleSource: "King Lear, Act 1, Scene 4",
    additionalExamples: [
      { text: "Ingratitude, thou marble-hearted fiend!", source: "King Lear, Act 1, Scene 4" },
      { text: "O, what a rogue and peasant slave am I!", source: "Hamlet, Act 2, Scene 2" },
      { text: "Et tu, Brute? Then fall, Caesar.", source: "Julius Caesar, Act 3, Scene 1" },
      { text: "My God, my God, why hast thou forsaken me?", source: "Psalm 22:1 (KJV)" },
      { text: "After all I've done for you, this is how you repay me?", source: "Common Modern Expression (Dramatic)" },
      { text: "I gave you the best years of my life.", source: "Common Modern Expression (Dramatic)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of complaint and affection" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "mesarchia",
    name: "Mesarchia",
    pronunciation: "mes-ar-kee-uh",
    definition: "Repetition of the same word or words at the beginning and middle of successive sentences. Peacham places this among the more elaborate figures of repetition, noting how it bindeth the parts of the sentence together by echoing a key word in different positions across parallel structures.",
    etymology: "Greek: mesos (middle) + arche (beginning)",
    example: "O Romeo, Romeo! wherefore art thou Romeo? Deny thy father and refuse thy name.",
    exampleSource: "Romeo and Juliet, Act 2, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "Our cause shall be our glory. Our cause shall be our legacy.", source: "Rhetorical Example" },
      { text: "This truth remains a truth eternal. This truth remains a truth unshaken.", source: "Rhetorical Example" },
      { text: "His words became his weapon. His words became his shield.", source: "Rhetorical Example" },
      { text: "The people found the people's voice. The people found the people's strength.", source: "Rhetorical Example" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of repetition" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "mesodiplosis",
    name: "Mesodiplosis",
    pronunciation: "mes-oh-di-ploh-sis",
    definition: "Repetition of the same word or words in the middle of successive sentences or clauses. Peacham notes this figure among those of repetition, wherein a word is doubled in the midst of clauses, creating a rhythmic pattern that reinforceth the central idea.",
    etymology: "Greek: mesos (middle) + diplosis (doubling)",
    example: "The heart IS willing, the spirit IS eager, the body IS ready.",
    exampleSource: "Classical Rhetoric",
    additionalExamples: [
      { text: "By honor AND dishonor, by evil report AND good report.", source: "2 Corinthians 6:8 (KJV)" },
      { text: "In weal OR woe, in peace OR strife.", source: "Medieval Poetry" },
      { text: "We must act AND speak, we must plan AND execute.", source: "Classical Rhetoric" },
      { text: "Some men ARE born great, some men ARE made great.", source: "Rhetorical Example" },
      { text: "The rich GROW richer, the poor GROW poorer.", source: "Economic Proverb" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of repetition" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "metalepsis",
    name: "Metalepsis",
    pronunciation: "met-uh-lep-sis",
    definition: "Referencing one thing through another remotely related thing; a double metonymy. Peacham treats this as a trope whereby we pass from one thing to another by degrees, each step being connected by association, so that the final reference is remote from but related to the original.",
    etymology: "Greek: metalepsis (participation)",
    example: "Was this the face that launched a thousand ships?",
    exampleSource: "Doctor Faustus (Marlowe)",
    additionalExamples: [
      { text: "The crown (referring to the king who wears it).", source: "Classical Metonymy" },
      { text: "I have nothing to offer but blood, toil, tears and sweat.", source: "Churchill (for sacrifice)" },
      { text: "Gray hairs should be respected. (for old age)", source: "Classical Rhetoric" },
      { text: "Lead (referring to bullets).", source: "Military Usage" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among tropes of words as a form of remote substitution" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Farfetcht'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "metaphor",
    name: "Metaphor",
    pronunciation: "met-uh-fawr",
    definition: "The artificial translation of one word from its proper signification to another not proper, but yet nigh and like. Peacham teaches that memory and judgement work together in framing metaphors: memory presents the comparison, and judgement applies it aptly.",
    etymology: "Greek: metapherein (to transfer)",
    example: "All the world's a stage.",
    exampleSource: "As You Like It, Act 2, Scene 7",
    additionalExamples: [
      { text: "Life's but a walking shadow, a poor player.", source: "Macbeth, Act 5, Scene 5" },
      { text: "Juliet is the sun.", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "The Lord is my shepherd.", source: "Psalm 23:1 (KJV)" },
      { text: "Hope is the thing with feathers.", source: "Emily Dickinson" },
      { text: "Look like the innocent flower, But be the serpent under't", source: "Macbeth, Act 1, Scene 5" },
      { text: "These violent delights have violent ends", source: "Romeo and Juliet, Act 2, Scene 6" },
      { text: "The cold within him froze his old features", source: "A Christmas Carol, Stave 1" },
      { text: "Satan's signature upon a face", source: "The Strange Case of Dr Jekyll and Mr Hyde, Chapter 1" },
      { text: "O, beware, my lord, of jealousy; It is the green-eyed monster which doth mock the meat it feeds on", source: "Othello, Act 3, Scene 3" },
      { text: "Her voice is full of money.", source: "The Great Gatsby, Chapter 7" },
      { text: "The mind is its own place, and in itself can make a heaven of hell, a hell of heaven.", source: "Milton, Paradise Lost, Book I" },
      { text: "The LORD is my light and my salvation.", source: "Psalm 27:1 (KJV)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed as first of the Tropes of Words" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Lakoff & Johnson. Metaphors We Live By (1980)"
    ],
    faqs: [
      { question: "What is a metaphor?", answer: "A metaphor is a direct identification of one thing with another, without using 'like' or 'as'. Where a simile says 'life is like a stage', a metaphor declares 'All the world's a stage' (As You Like It). Peacham called it 'the artificial translation of one word from its proper signification to another' — the word is transplanted into new territory to illuminate the subject." },
      { question: "What is the difference between a metaphor and a simile?", answer: "A simile signals its comparison with 'like' or 'as': 'She is like a rose.' A metaphor makes the equation absolute: 'She is a rose.' The metaphor is bolder because it asserts identity rather than resemblance. In GCSE analysis, metaphors tend to carry more analytical weight because they show a writer making a definitive claim about the nature of something." },
      { question: "What is an extended metaphor?", answer: "An extended metaphor (or sustained metaphor) develops a single comparison across multiple lines, stanzas, or even an entire poem. Shakespeare's 'All the world's a stage' extends across seven ages of man, each stage of life becoming a theatrical role. When analysing extended metaphors, show how successive details build the central comparison and what cumulative effect this creates." },
      { question: "How do you analyse a metaphor in Macbeth?", answer: "Macbeth is rich in metaphors. 'Life's but a walking shadow, a poor player' compares life to a hollow theatrical performance — temporary, insignificant, and ultimately silenced. 'The cold within him froze his old features' (A Christmas Carol) shows Dickens using metaphor to literalise a moral quality. For any metaphor, identify what quality is being transferred and what this reveals about the writer's attitude to the subject." },
      { question: "What is a dead metaphor?", answer: "A dead metaphor is one so familiar it no longer registers as a comparison — 'the leg of a table', 'the head of the company', 'the mouth of a river'. These were once vivid metaphors but have become frozen into the language. Writers sometimes deliberately revive dead metaphors by extending them or placing them in unexpected contexts, forcing the reader to feel the original strangeness again." }
    ]
  },
  {
    id: "metaplasmus",
    name: "Metaplasmus",
    pronunciation: "met-uh-plaz-mus",
    definition: "Alteration of the spelling of a word. Peacham places this among the figures affecting the form of words, noting it is a general term for any change made in a word by adding, subtracting, or transposing letters or syllables, whether for metre, emphasis, or the pleasantness of sound.",
    etymology: "Greek: metaplasmos (remodeling)",
    example: "'Tis (for It is)",
    exampleSource: "Common Poetic Usage",
    additionalExamples: [
      { text: "O'er (for over).", source: "Poetic Contraction" },
      { text: "E'en (for even).", source: "Renaissance Poetry" },
      { text: "Ne'er (for never).", source: "Shakespearean Usage" },
      { text: "'Twas the night before Christmas.", source: "Clement Clarke Moore" }
    ],
    category: "Grammar",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed as a general term for figures affecting word form" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "metastasis",
    name: "Metastasis",
    pronunciation: "muh-tas-tuh-sis",
    definition: "Passing over an issue quickly; or turning back an objection against the one who made it. Peacham notes this figure serveth when the orator removeth the blame from himself and casteth it upon another, or when he passeth swiftly over a matter he would not have examined too closely.",
    etymology: "Greek: metastasis (removal)",
    example: "Thou dost lie in't, to be in't and say it is thine: 'tis for the dead, not for the quick.",
    exampleSource: "Hamlet, Act 5, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "He that is without sin among you, let him first cast a stone.", source: "John 8:7 (KJV)" },
      { text: "You call me murderer? Your hands are redder than mine.", source: "Classical Rhetoric" },
      { text: "Physician, heal thyself.", source: "Luke 4:23 (KJV)" },
      { text: "Why beholdest thou the mote in thy brother's eye?", source: "Matthew 7:3 (KJV)" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of evasion and deflection" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "metonymy",
    name: "Metonymy",
    alsoKnownAs: "Name Substitution",
    pronunciation: "muh-ton-uh-mee",
    definition: "Substitution of some attributive or suggestive word for what is actually meant. Peacham places this among the principal tropes, noting it nameth one thing by another that is near unto it, as the cause for the effect, the container for the thing contained.",
    etymology: "Greek: meta (change) + onoma (name)",
    example: "The pen is mightier than the sword.",
    exampleSource: "Bulwer-Lytton",
    additionalExamples: [
      { text: "The crown must decide. (for the monarch)", source: "Political Rhetoric" },
      { text: "Friends, Romans, countrymen, lend me your ears.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "The White House announced today. (for the President)", source: "Modern Political Usage" },
      { text: "All hands on deck. (for sailors)", source: "Nautical Usage" },
      { text: "The sceptre shall not depart from Judah.", source: "Genesis 49:10 (KJV)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed under Tropes of Words" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Misnamer'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Lakoff & Johnson. Metaphors We Live By (1980)"
    ],
    faqs: [
      { question: "What is metonymy?", answer: "Metonymy is a figure of substitution in which one word stands for another based on close association — cause for effect, container for contents, symbol for thing symbolised. 'The pen is mightier than the sword' substitutes 'pen' for writing/ideas and 'sword' for military force. Peacham placed it among the principal tropes, noting it 'nameth one thing by another that is near unto it.'" },
      { question: "What is the difference between metonymy and synecdoche?", answer: "Synecdoche uses a part to represent the whole (or whole for part): 'hands' for sailors. Metonymy uses an associated attribute or concept: 'the crown decided' uses the crown (symbol) for the monarch (the person). The distinction is one of logical relation — physical part-whole for synecdoche, conceptual association for metonymy. The boundary is genuinely fuzzy, and classical rhetoricians often treated them as overlapping categories." },
      { question: "What are common everyday examples of metonymy?", answer: "Modern English is saturated with metonymy: 'the White House announced' (building for administration), 'Hollywood produces blockbusters' (place for industry), 'Wall Street reacted' (location for financial markets), 'the press reported' (tool for journalists). These are so routine that we rarely notice them as figures. In literature, the effect is more deliberate and noticeable." },
      { question: "How is metonymy used in political rhetoric?", answer: "Politicians use metonymy to make abstract concepts tangible and emotionally resonant. 'The Crown must decide' makes power feel both ancient and impersonal. 'The sword of justice' makes legal authority feel forceful. During wartime, 'blood and toil' and 'iron and fire' use the physical materials of war to stand for the whole experience of it, making the argument visceral rather than abstract." },
      { question: "How do you analyse metonymy in A-Level English?", answer: "Identify what the literal word represents and then explore the connotations of the substitution. The choice of vehicle matters: why 'the pen' rather than 'writing'? The pen implies individual craft, intimacy, the physical act. 'The sword' implies violence, male power, directness. The metonymy is not neutral — the specific substitution shapes the reader's understanding of the claim being made." }
    ]
  },
  {
    id: "mimesis",
    name: "Mimesis",
    pronunciation: "mi-mee-sis",
    definition: "Imitation of another person's speech or gestures. Peacham relates this to the art of impersonation, noting it serveth when the orator counterfeiteth another's manner of speaking or behaving, whether for mockery, instruction, or to bring the absent person vividly before the audience.",
    etymology: "Greek: mimesis (imitation)",
    example: "Falstaff imitating the King.",
    exampleSource: "Henry IV Part 1",
    additionalExamples: [
      { text: "The player's imitation of the king's manner and speech.", source: "Hamlet, Act 3, Scene 2" },
      { text: "Art imitates nature.", source: "Aristotle, Poetics" },
      { text: "Hold the mirror up to nature.", source: "Hamlet, Act 3, Scene 2" },
      { text: "Life imitates Art far more than Art imitates Life.", source: "Oscar Wilde" }
    ],
    category: "Ethos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of impersonation" },
      { author: "Aristotle", work: "Poetics", year: "c. 335 BC" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Auerbach, Erich. Mimesis: The Representation of Reality in Western Literature (1946)"
    ]
  },
  {
    id: "mycterismus",
    name: "Mycterismus",
    pronunciation: "mik-ter-iz-mus",
    definition: "A subtle mock or sneer. Peacham places this among the figures of scorn, noting it is a secret scoff or privy taunt whereby we mock another under pretence of praise, the meaning being contrary to the words, and detected by the speaker's manner or tone.",
    etymology: "Greek: mykterizein (to sneer)",
    example: "Yet Brutus says he was ambitious; and Brutus is an honourable man.",
    exampleSource: "Julius Caesar, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "O, what a noble mind is here o'erthrown!", source: "Hamlet, Act 3, Scene 1" },
      { text: "What a piece of work is a man! (said ironically)", source: "Hamlet, Act 2, Scene 2" },
      { text: "An honourable man indeed! (with contempt)", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "A fine friend you turned out to be.", source: "Common Sarcasm" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of scorn and mockery" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Fleering Frumpe'" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  // N
  {
    id: "neologia",
    name: "Neologia",
    pronunciation: "nee-oh-loh-jee-uh",
    definition: "Coining a new word. Peacham treats this under figures of grammatical invention, noting that poets and orators may forge new words when necessity requireth, either by compounding existing words, borrowing from other tongues, or creating fresh terms to express novel ideas.",
    etymology: "Greek: neos (new) + logos (word)",
    example: "Eyeball, assassination, lonely (all coined by Shakespeare).",
    exampleSource: "Shakespeare's Works",
    additionalExamples: [
      { text: "Pandemonium (coined by Milton for the capital of Hell).", source: "Milton, Paradise Lost" },
      { text: "Bedazzled, lacklustre, obscene (Shakespeare coinages).", source: "Shakespeare's Works" },
      { text: "Seraph (coined by Milton from Hebrew).", source: "Milton, Paradise Lost" },
      { text: "Majestic, amazement, generous (all Shakespearean coinages).", source: "Shakespeare's Works" }
    ],
    category: "Grammar",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of grammatical invention" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "noema",
    name: "Noema",
    pronunciation: "noh-ee-muh",
    definition: "Speech that is obscure or subtle. Peacham notes this figure occurreth when the orator speaketh darkly, so that his meaning is not easily perceived by the common hearer, but requireth wit and understanding to penetrate, as in riddles, prophecies, and philosophical utterances.",
    etymology: "Greek: noema (thought)",
    example: "Out of the eater came forth meat, and out of the strong came forth sweetness.",
    exampleSource: "Judges 14:14 (KJV) - Samson's riddle",
    additionalExamples: [
      { text: "Dark with excessive bright thy skirts appear.", source: "Milton, Paradise Lost" },
      { text: "I will utter dark sayings of old.", source: "Psalm 78:2 (KJV)" },
      { text: "There are more things in heaven and earth, Horatio, Than are dreamt of in your philosophy.", source: "Hamlet, Act 1, Scene 5" },
      { text: "The quality of mercy is not strain'd, It droppeth as the gentle rain from heaven.", source: "The Merchant of Venice, Act 4, Scene 1" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of obscure speech" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  // O
  {
    id: "objurgatio",
    name: "Objurgatio",
    pronunciation: "ob-jur-gay-she-oh",
    definition: "Scolding or rebuking someone. Peacham places this among figures of vehement affection, noting it serveth when the speaker is moved by righteous anger to reprove and chide another for their faults, using sharp and bitter words to correct wickedness.",
    etymology: "Latin: objurgare (to chide)",
    example: "Get thee to a nunnery!",
    exampleSource: "Hamlet, Act 3, Scene 1",
    additionalExamples: [
      { text: "Thou art a villain!", source: "Romeo and Juliet, Act 3, Scene 1" },
      { text: "Out, damned spot! out, I say!", source: "Macbeth, Act 5, Scene 1" },
      { text: "Woe unto you, scribes and Pharisees, hypocrites!", source: "Matthew 23:13 (KJV)" },
      { text: "Hence, horrible shadow! Unreal mockery, hence!", source: "Macbeth, Act 3, Scene 4" }
    ],
    category: "Ethos",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of vehement affection" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "obsecratio",
    name: "Obsecratio",
    pronunciation: "ob-seh-kray-she-oh",
    definition: "Beseeching or imploring. Peacham notes this figure is employed when the orator doth earnestly entreat and beseech, often calling upon sacred things or invoking heaven itself to witness the sincerity of his petition, moving the hearer to compassion.",
    etymology: "Latin: obsecrare (to beseech)",
    example: "I do beseech you...",
    exampleSource: "Othello, Act 3, Scene 3",
    additionalExamples: [
      { text: "I pray you, in your letters, When you shall these unlucky deeds relate.", source: "Othello, Act 5, Scene 2" },
      { text: "O, I beseech you, Though I perchance am vicious in my guess.", source: "Othello, Act 3, Scene 3" },
      { text: "I beseech thee, by thy virtues and by thy power.", source: "Classical Rhetoric" },
      { text: "Have mercy upon me, O Lord, for I am weak.", source: "Psalm 6:2 (KJV)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of supplication" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "obtestatio",
    name: "Obtestatio",
    pronunciation: "ob-tes-tay-she-oh",
    definition: "Calling upon God or others as witnesses. Peacham places this among figures of confirmation, noting it serveth when the speaker protesteth his truth by calling upon God, heaven, or sacred things to witness the verity of his words, thereby adding weight and solemnity to his speech.",
    etymology: "Latin: obtestari (to call as witness)",
    example: "By all the vows that ever men have broke, in number more than ever women spoke.",
    exampleSource: "A Midsummer Night's Dream, Act 1, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "Heaven is my judge.", source: "Richard II, Act 1, Scene 1" },
      { text: "By the eternal God, I speak the truth.", source: "Classical Oath" },
      { text: "The Lord be a true and faithful witness between us.", source: "Jeremiah 42:5 (KJV)" },
      { text: "I call heaven and earth to record this day against you.", source: "Deuteronomy 30:19 (KJV)" }
    ],
    category: "Ethos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of confirmation and oath" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "ominasio",
    name: "Ominasio",
    pronunciation: "om-i-nay-she-oh",
    definition: "Predicting a bad outcome to dissuade someone. Peacham notes this figure serveth when the orator prophesieth evil to come if certain actions be taken or avoided not, using the fear of ill consequence to dissuade or warn, as do prophets and counselors.",
    etymology: "Latin: ominari (to presage)",
    example: "By the pricking of my thumbs, something wicked this way comes.",
    exampleSource: "Macbeth, Act 4, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "Beware the ides of March.", source: "Julius Caesar, Act 1, Scene 2" },
      { text: "In the day that thou eatest thereof thou shalt surely die.", source: "Genesis 2:17 (KJV)" },
      { text: "If thou openest not, the city shall fall.", source: "Classical Rhetoric" },
      { text: "Mark me well: this path leads only to destruction.", source: "Marlowe, Doctor Faustus" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of warning and prophecy" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "onedismus",
    name: "Onedismus",
    pronunciation: "on-uh-diz-mus",
    definition: "Reproaching someone for their ingratitude or impiety. Peacham notes this figure serveth when the speaker upbraideth another for ingratitude, recounting benefits bestowed and kindness shown, only to be repaid with unkindness, thereby moving the hearer to indignation against the ungrateful party.",
    etymology: "Greek: oneidismos (reproach)",
    example: "I gave you life, and you give me death.",
    exampleSource: "King Lear (Thematic)",
    additionalExamples: [
      { text: "How sharper than a serpent's tooth it is To have a thankless child!", source: "King Lear, Act 1, Scene 4" },
      { text: "I have given suck, and know How tender 'tis to love the babe that milks me.", source: "Macbeth, Act 1, Scene 7" },
      { text: "Honour thy father and thy mother.", source: "Exodus 20:12 (KJV)" },
      { text: "Is this the promised end? Or image of that horror?", source: "King Lear, Act 5, Scene 3" }
    ],
    category: "Pathos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of reproach" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "onomatopoeia",
    name: "Onomatopoeia",
    pronunciation: "on-uh-mat-uh-pee-uh",
    definition: "Use of words whose sound echoes the sense. Peacham places this among figures of sound, noting it is when words are so formed that their very sound doth imitate the thing signified, as 'buzz' for the bee's noise, or 'crash' for the sound of breaking.",
    etymology: "Greek: onoma (name) + poiein (to make)",
    example: "Bow-wow. The watch-dogs bark! Bow-wow.",
    exampleSource: "The Tempest, Act 1, Scene 2",
    additionalExamples: [
      { text: "Hark, hark! the lark at heaven's gate sings.", source: "Cymbeline, Act 2, Scene 3" },
      { text: "The murmuring surge, That on the unnumber'd idle pebbles chafes.", source: "King Lear, Act 4, Scene 6" },
      { text: "The buzzing night-flies bite him.", source: "Antony and Cleopatra, Act 3, Scene 13" },
      { text: "Ding, dong, bell.", source: "The Tempest, Act 1, Scene 2" },
      { text: "The shard-borne beetle with his drowsy hums", source: "Macbeth, Act 3, Scene 2" },
      { text: "The murmuring of innumerable bees.", source: "Alfred Lord Tennyson, The Princess (1847)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of sound" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is onomatopoeia?", answer: "Onomatopoeia is the use of words whose sound imitates or echoes the thing they describe. Peacham placed it among the figures of sound, noting 'words are so formed that their very sound doth imitate the thing signified.' 'Buzz', 'crash', 'hiss', 'murmur', 'bang' — the word sounds like what it means. In poetry, onomatopoeia creates a physical sensation of the thing being described, making the reader hear as well as understand." },
      { question: "What are the best examples of onomatopoeia in Shakespeare?", answer: "'The murmuring surge, that on the unnumber'd idle pebbles chafes' (King Lear, Act 4, Scene 6) uses the repeated m and r sounds of 'murmuring' and 'surge' to recreate the sound of the sea. 'Hark, hark! the lark at heaven's gate sings' (Cymbeline) uses the sharp, ascending 'hark' to imitate an alert listening. 'The shard-borne beetle with his drowsy hums' (Macbeth) uses the droning m and z sounds to recreate the beetle's sound." },
      { question: "What is the difference between onomatopoeia and phonaesthesia?", answer: "Onomatopoeia involves words that directly imitate sounds: 'buzz', 'crash', 'murmur'. Phonaesthesia (or sound symbolism) is the broader phenomenon where certain sounds or sound clusters carry consistent emotional or sensory associations — the 'gl' cluster (gleam, glimmer, glow, glisten) suggests light; 'sl' (slime, slug, slouch, slither) suggests unpleasantness. Onomatopoeia is a specific type of sound symbolism where the match is direct and sonic rather than associative." },
      { question: "How does onomatopoeia work in poetry analysis?", answer: "In poetry analysis, onomatopoeia is most effective when it goes beyond single words to create a sonic texture across a whole line or passage. Keats's 'Season of mists and mellow fruitfulness' is onomatopoeic in its softness — the m, l, and f sounds recreate the soft, ripe warmth of autumn. When identifying onomatopoeia, always ask: does the sound of the passage match and reinforce its meaning? If so, explain exactly which sounds and which qualities of meaning they enact." },
      { question: "Is onomatopoeia culturally universal?", answer: "No — and this is an important linguistic point. While some onomatopoeic words are remarkably similar across languages (because they imitate real sounds), many differ significantly. A dog says 'woof' in English, 'wau-wau' in German, 'ouaf' in French, 'wan wan' in Japanese. This shows that onomatopoeia is not a simple direct imitation but is shaped by each language's sound system and conventions. The word sounds like the thing — but the language also shapes how we hear the thing." }
    ]
  },
  {
    id: "optatio",
    name: "Optatio",
    pronunciation: "op-tay-she-oh",
    definition: "Expressing a wish or desire. Peacham places this among figures of exclamation, noting it is a passionate expression of desire wherein the speaker wisheth for something ardently, often beginning with 'O that' or 'Would that,' moving the hearer by the vehemence of longing.",
    etymology: "Latin: optare (to wish)",
    example: "O that this too too solid flesh would melt...",
    exampleSource: "Hamlet, Act 1, Scene 2",
    additionalExamples: [
      { text: "O, for a Muse of fire, that would ascend The brightest heaven of invention!", source: "Henry V, Prologue" },
      { text: "Would I were dead! if God's good will were so.", source: "Richard III, Act 1, Scene 2" },
      { text: "O that I were as great As is my grief, or lesser than my name!", source: "Richard II, Act 3, Scene 3" },
      { text: "Oh that my tongue were in the thunder's mouth!", source: "King John, Act 3, Scene 4" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of exclamation and desire" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "orcos",
    name: "Orcos",
    alsoKnownAs: "Swearing an Oath",
    pronunciation: "or-kos",
    definition: "Swearing an oath to confirm the truth of what one says. Peacham places this among figures of confirmation, noting it serveth when the speaker invoketh God, heaven, or sacred things as witness to the truth of his words, adding solemnity and binding himself to verity.",
    etymology: "Greek: horkos (oath)",
    example: "By heaven, I do love, and it hath taught me to rhyme and to be melancholy.",
    exampleSource: "Love's Labour's Lost, Act 4, Scene 3",
    additionalExamples: [
      { text: "I swear by my sword.", source: "Hamlet, Act 1, Scene 5" },
      { text: "By the eternal God, I'll ne'er yield!", source: "Henry VI Part 3, Act 1, Scene 4" },
      { text: "Heaven is my judge, not I for love and duty.", source: "Othello, Act 1, Scene 1" },
      { text: "As God is my witness, I'll never be hungry again.", source: "Scarlett O'Hara, Gone with the Wind (1939)" },
      { text: "I swear to God.", source: "Common Modern Oath (Colloquial)" },
      { text: "On my mother's grave, I speak the truth.", source: "Common Modern Oath (Colloquial)" }
    ],
    category: "Ethos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of confirmation and oath" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "oxymoron",
    name: "Oxymoron",
    seoTitle: "Oxymoron: Definition, Meaning & Examples (Shakespeare & GCSE) | Wit & Word",
    seoDescription: "An oxymoron joins two contradictory words to create a striking paradox — 'sweet sorrow', 'cold fire', 'cruel to be kind'. Clear definition, origin, and examples from Shakespeare for GCSE English.",
    pronunciation: "ok-si-mawr-on",
    definition: "A figure of speech in which apparently contradictory terms appear in conjunction. Peacham notes this figure yokes together words of contrary signification, creating a witty and paradoxical expression that arrests the hearer's attention.",
    etymology: "Greek: oxus (sharp) + moros (foolish)",
    example: "Parting is such sweet sorrow.",
    exampleSource: "Romeo and Juliet, Act 2, Scene 2",
    additionalExamples: [
      { text: "O heavy lightness! serious vanity!", source: "Romeo and Juliet, Act 1, Scene 1" },
      { text: "Feather of lead, bright smoke, cold fire, sick health!", source: "Romeo and Juliet, Act 1, Scene 1" },
      { text: "I must be cruel, only to be kind.", source: "Hamlet, Act 3, Scene 4" },
      { text: "O miserable abundance, O beggarly riches!", source: "John Donne, Devotions" },
      { text: "O loving hate! O heavy lightness!", source: "Romeo and Juliet, Act 1, Scene 1" },
      { text: "Disgustful curiosity", source: "The Strange Case of Dr Jekyll and Mr Hyde, Chapter 2" },
      { text: "Cold pastoral", source: "Keats, Ode on a Grecian Urn" },
      { text: "Parting is such sweet sorrow, that I shall say good night till it be morrow.", source: "Romeo and Juliet, Act 2, Scene 2" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed under Tropes" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  // P
  {
    id: "palilogia",
    name: "Palilogia (Repetition)",
    pronunciation: "pal-uh-loh-jee-uh",
    definition: "Repetition of a word for emphasis. Peacham places this among the figures of repetition, noting it serveth when we repeat the same word immediately for vehemence and passion, the doubling or trebling expressing the speaker's earnestness or deep emotion.",
    etymology: "Greek: palin (again) + logos (word)",
    example: "Hamlet, Hamlet! (Ghost calling)",
    exampleSource: "Hamlet",
    additionalExamples: [
      { text: "O Romeo, Romeo! wherefore art thou Romeo?", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "Words, words, words.", source: "Hamlet, Act 2, Scene 2" },
      { text: "Never, never, never, never, never!", source: "King Lear, Act 5, Scene 3" },
      { text: "Tomorrow, and tomorrow, and tomorrow.", source: "Macbeth, Act 5, Scene 5" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of repetition" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "paeanismus",
    name: "Paeanismus",
    alsoKnownAs: "Exclamation of Triumph",
    pronunciation: "pee-an-iz-mus",
    definition: "An exclamation of triumph or victory; a song of praise or thanksgiving. Peacham places this among figures of exclamation, noting it serveth when the speaker, exultant in victory or deliverance, bursteth forth into joyful praise and triumph over adversity.",
    etymology: "Greek: paianismos (song of triumph)",
    example: "O Death, where is thy sting? O grave, where is thy victory?",
    exampleSource: "1 Corinthians 15:55 (KJV)",
    additionalExamples: [
      { text: "Now is the winter of our discontent Made glorious summer by this sun of York!", source: "Richard III, Act 1, Scene 1" },
      { text: "O brave new world, That has such people in't!", source: "The Tempest, Act 5, Scene 1" },
      { text: "Victory! Victory!", source: "Classical Triumph" },
      { text: "We shall fight on the beaches... we shall never surrender.", source: "Winston Churchill (1940)" },
      { text: "Free at last! Free at last! Thank God Almighty, we are free at last!", source: "Martin Luther King Jr., I Have a Dream (1963)" },
      { text: "Yes we can!", source: "Barack Obama (2008)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of exclamation and triumph" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "parable",
    name: "Parable",
    pronunciation: "par-uh-bul",
    definition: "A simple story used to illustrate a moral or spiritual lesson. Peacham relates this to figures of comparison, noting that a parable is an extended similitude wherein a feigned or real history is used to teach some moral truth, after the manner of the prophets and wise teachers.",
    etymology: "Greek: parabole (comparison)",
    example: "The Parable of the Sower",
    exampleSource: "Biblical",
    additionalExamples: [
      { text: "The kingdom of heaven is like unto a merchant man, seeking goodly pearls.", source: "Matthew 13:45 (KJV)" },
      { text: "A certain man had two sons: And the younger of them said unto his father, Father, give me the portion of goods.", source: "Luke 15:11-12 (KJV)" },
      { text: "There was a certain rich man, which was clothed in purple and fine linen.", source: "Luke 16:19 (KJV)" },
      { text: "A sower went out to sow his seed: and as he sowed, some fell by the way side.", source: "Luke 8:5 (KJV)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of comparison and similitude" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "paradiastole",
    name: "Paradiastole",
    pronunciation: "par-uh-dy-as-tuh-lee",
    definition: "Reframing a vice as a virtue (e.g., calling rashness 'bravery'). Peacham notes this figure is employed when we excuse a fault by giving it a fairer name, or distinguish between things that seem alike, putting the best construction upon another's actions for the sake of charity or persuasion.",
    etymology: "Greek: paradiastole (distinction)",
    example: "Not that I loved Caesar less, but that I loved Rome more.",
    exampleSource: "Julius Caesar, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "She's not stubborn, she's principled.", source: "Classical Rhetoric" },
      { text: "He's not cowardly, but merely cautious.", source: "Classical Rhetoric" },
      { text: "They weren't rebels, they were freedom fighters.", source: "Political Rhetoric" },
      { text: "Not cruelty, but justice moves my hand.", source: "Renaissance Tragedy" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of distinction" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Curry-favell'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Skinner, Quentin. Reason and Rhetoric in the Philosophy of Hobbes (1996)"
    ]
  },
  {
    id: "paradox",
    name: "Paradox",
    pronunciation: "par-uh-doks",
    definition: "An assertion seemingly opposed to common sense, but that may yet have some truth in it. Peacham notes this figure is used when an orator affirmeth somewhat that seemeth absurd and contrary to received opinion, yet upon examination proveth to contain hidden truth, thereby sharpening the wit of the hearer.",
    etymology: "Greek: para (beyond) + doxa (opinion)",
    example: "Cowards die many times before their deaths; The valiant never taste of death but once.",
    exampleSource: "Julius Caesar, Act 2, Scene 2",
    additionalExamples: [
      { text: "I must be cruel, only to be kind.", source: "Hamlet, Act 3, Scene 4" },
      { text: "The first shall be last; and the last shall be first.", source: "Matthew 19:30 (KJV)" },
      { text: "What a strange drowsiness possesses them! Methinks I am too savage.", source: "The Tempest, Act 3, Scene 3" },
      { text: "More matter with less art.", source: "Hamlet, Act 2, Scene 2" },
      { text: "I am bound upon a wheel of fire", source: "King Lear, Act 4, Scene 7" },
      { text: "Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over.", source: "Luke 6:38 (KJV)" }
    ],
    category: "Logos",
    difficulty: "Scholar",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of assertion" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Wonderer'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Colie, Rosalie. Paradoxia Epidemica: The Renaissance Tradition of Paradox (1966)"
    ]
  },
  {
    id: "paragoge",
    name: "Paragoge",
    pronunciation: "par-uh-goh-jee",
    definition: "Adding a letter or syllable to the end of a word. Peacham lists this among figures of metaplasmus, noting it is the addition of a letter or syllable to the end of a word, often employed by poets for metre or to give archaic flavour to their verse.",
    etymology: "Greek: paragoge (leading past)",
    example: "Withouten (for without)",
    exampleSource: "Archaic Usage",
    additionalExamples: [
      { text: "Righten (for right).", source: "Middle English Poetry" },
      { text: "Betweenen (for between).", source: "Archaic Usage" },
      { text: "Againsten (for against).", source: "Medieval English" },
      { text: "Amongen (for among).", source: "Chaucer, Canterbury Tales" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of metaplasmus" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "paralipsis",
    name: "Paralipsis",
    alsoKnownAs: "Mentioning by Neglecting",
    pronunciation: "par-uh-lip-sis",
    definition: "Stating and drawing attention to something in the very act of pretending to pass it over. Peacham notes this figure is a cunning device wherein the orator saith he will not speak of something, and yet in so saying doth speak of it, thereby making the matter more notable by seeming to omit it.",
    etymology: "Greek: paraleipein (to omit)",
    example: "Have patience, gentle friends, I must not read it; It is not meet you know how Caesar loved you.",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    additionalExamples: [
      { text: "I will not say how much I have spent in seeking him.", source: "Cicero, Pro Caelio" },
      { text: "Not that I loved Caesar less, but that I loved Rome more.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "I speak not to disprove what Brutus spoke.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "Far be it from me to mention his crimes.", source: "Classical Oratory" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of omission" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Passager'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "parallelism",
    name: "Parallelism",
    pronunciation: "par-uh-lel-iz-um",
    definition: "Similarity of structure in a pair or series of related words, phrases, or clauses. Peacham treats this principle under several figures, noting that placing like forms together in balanced construction giveth force and beauty to speech, making it easier to remember and more pleasing to the ear.",
    etymology: "Greek: parallelos (beside one another)",
    example: "She loved me for the dangers I had passed, And I loved her that she did pity them.",
    exampleSource: "Othello, Act 1, Scene 3",
    additionalExamples: [
      { text: "I came, I saw, I conquered.", source: "Julius Caesar (attributed)" },
      { text: "To err is human; to forgive, divine.", source: "Alexander Pope, Essay on Criticism" },
      { text: "Eye for eye, tooth for tooth, hand for hand, foot for foot.", source: "Exodus 21:24 (KJV)" },
      { text: "Blessed are the meek: for they shall inherit the earth.", source: "Matthew 5:5 (KJV)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to Parison and Isocolon" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "paramythia",
    name: "Paramythia",
    pronunciation: "par-uh-mith-ee-uh",
    definition: "Consoling or encouraging someone in distress. Peacham places this among figures of comfort, noting it serveth when the orator offereth words of solace to one that is grieved or afflicted, assuaging sorrow by sweet persuasion and the promise of better things to come.",
    etymology: "Greek: paramythia (consolation)",
    example: "Be not afraid; the isle is full of noises, Sounds and sweet airs, that give delight and hurt not.",
    exampleSource: "Caliban, The Tempest, Act 3, Scene 2",
    additionalExamples: [
      { text: "Fear not, for I am with thee; be not dismayed, for I am thy God.", source: "Isaiah 41:10 (KJV)" },
      { text: "Come what come may, Time and the hour runs through the roughest day.", source: "Macbeth, Act 1, Scene 3" },
      { text: "All shall be well, and all manner of thing shall be well.", source: "Julian of Norwich, Revelations of Divine Love" },
      { text: "Give sorrow words; the grief that does not speak knits up the o-er wrought heart and bids it break.", source: "Malcolm, Macbeth, Act 4, Scene 3" },
      { text: "Be of good cheer, Master Ridley, and play the man.", source: "Hugh Latimer to Nicholas Ridley, 1555" },
      { text: "To-morrow, and to-morrow, and to-morrow... it is a tale told by an idiot, full of sound and fury, signifying nothing.", source: "Macbeth, Act 5, Scene 5 (dark consolation)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of comfort and consolation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "parenthesis",
    name: "Parenthesis",
    pronunciation: "puh-ren-thuh-sis",
    definition: "Insertion of a verbal unit that interrupts the flow of the sentence. Peacham notes this figure serveth when we interpose a clause or sentence in the midst of our speech, which though it might be left out without harm to the grammatical construction, yet it addeth force, explanation, or feeling to what we say.",
    etymology: "Greek: para (beside) + en (in) + tithenai (to place)",
    example: "I kiss thy hand, but not in flattery, Caesar; Desiring thee that Publius Cimber may Have an immediate freedom of repeal.",
    exampleSource: "Julius Caesar, Act 3, Scene 1",
    additionalExamples: [
      { text: "But soft, what light through yonder window breaks?", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "He—for there was no second here—seemed to me to be brave.", source: "Classical Rhetoric" },
      { text: "Let me—if I do not flatter myself—add one thing more.", source: "Cicero, Pro Milone" },
      { text: "She (I mean Juliet) speaks like an angel.", source: "Renaissance Usage" }
    ],
    category: "Grammar",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of interruption" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "pareuresis",
    name: "Pareuresis",
    pronunciation: "par-yoo-ree-sis",
    definition: "Offering an excuse or pretext. Peacham places this among figures of excuse, noting it serveth when the orator allegeth some reasonable cause or pretence to justify or excuse his action, thereby mitigating blame or deflecting censure through the semblance of necessity.",
    etymology: "Greek: pareuresis (pretext)",
    example: "I could not send it — here it is again — nor get a messenger to bring it thee, so fearful were they of infection.",
    exampleSource: "Romeo and Juliet, Act 5, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "I have done no more than what is right, And if I seem to have done wrong, the gods know best.", source: "Classical Rhetoric" },
      { text: "I was detained by urgent matters of state.", source: "Renaissance Drama" },
      { text: "The fault, dear Brutus, is not in our stars, But in ourselves.", source: "Julius Caesar, Act 1, Scene 2" },
      { text: "My poverty, but not my will, consents.", source: "Romeo and Juliet, Act 5, Scene 1" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of excuse and mitigation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "parison",
    name: "Parison",
    pronunciation: "par-uh-son",
    definition: "Corresponding structure in a series of clauses (often used with Isocolon). Peacham notes this figure is a kind of even measure wherein clauses are framed in like number of words and similar construction, so that they answer one another in balanced proportion, delighting the ear with their symmetry.",
    etymology: "Greek: parisos (evenly balanced)",
    example: "I came, I saw, I conquered.",
    exampleSource: "Julius Caesar (attributed)",
    additionalExamples: [
      { text: "His life was gentle, and the elements / So mix'd in him that Nature might stand up.", source: "Julius Caesar, Act 5, Scene 5" },
      { text: "The eye of man hath not heard, the ear of man hath not seen.", source: "A Midsummer Night's Dream, Act 4, Scene 1" },
      { text: "Reading maketh a full man; conference a ready man; and writing an exact man.", source: "Francis Bacon, Of Studies" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of balance and symmetry" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "paroemion",
    name: "Paroemion",
    pronunciation: "puh-ree-mee-on",
    definition: "Excessive alliteration. Peacham places this among figures of words, noting it is a repetition of the same letter at the beginning of several words in succession, creating a pleasing similitude of sound, though warning that excess may render speech affected or ridiculous.",
    etymology: "Greek: paroimoios (nearly like)",
    example: "The preyful princess pierced and prick'd a pretty pleasing pricket.",
    exampleSource: "Love's Labour's Lost, Act 4, Scene 2",
    additionalExamples: [
      { text: "Full fathom five thy father lies.", source: "The Tempest, Act 1, Scene 2" },
      { text: "Peter Piper picked a peck of pickled peppers.", source: "Traditional Tongue Twister" },
      { text: "From forth the fatal loins of these two foes.", source: "Romeo and Juliet, Prologue" },
      { text: "Behemoth, biggest born of earth, upheaved His vastness.", source: "Milton, Paradise Lost" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under figures of words for sound repetition" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "paroenesis",
    name: "Paroenesis",
    alsoKnownAs: "Fatherly Counsel",
    pronunciation: "par-ee-nee-sis",
    definition: "Giving advice or admonition; fatherly counsel or exhortation. Peacham notes this figure serveth when the speaker, as a wise counselor or parent, giveth precepts and admonitions for the hearer's benefit and improvement, speaking with the authority of experience and care.",
    etymology: "Greek: parainesis (exhortation)",
    example: "This above all: to thine own self be true.",
    exampleSource: "Hamlet, Act 1, Scene 3",
    additionalExamples: [
      { text: "Give every man thy ear, but few thy voice; Take each man's censure, but reserve thy judgment.", source: "Hamlet, Act 1, Scene 3" },
      { text: "Neither a borrower nor a lender be; For loan oft loses both itself and friend.", source: "Hamlet, Act 1, Scene 3" },
      { text: "Train up a child in the way he should go: and when he is old, he will not depart from it.", source: "Proverbs 22:6 (KJV)" },
      { text: "Listen to your father's instruction and do not forsake your mother's teaching.", source: "Proverbs 1:8 (KJV)" },
      { text: "May the Force be with you.", source: "Star Wars (1977)" },
      { text: "With great power comes great responsibility.", source: "Uncle Ben, Spider-Man (2002)" }
    ],
    category: "Ethos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of counsel and admonition" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "paromoiosis",
    name: "Paromoiosis",
    pronunciation: "par-oh-moy-oh-sis",
    definition: "Parallelism of sound between the words of adjacent clauses (rhyme or assonance). Peacham notes this figure is an assimilation or likeness of sound between members of a sentence, whether at their beginnings or endings, creating a musical quality that helpeth the memory and delighteth the ear.",
    etymology: "Greek: paromoiosis (assimilation)",
    example: "Veni, vidi, vici.",
    exampleSource: "Julius Caesar (I came, I saw, I conquered — parallel 'v' sounds and '-i' endings)",
    additionalExamples: [
      { text: "To err is human, to forgive divine.", source: "Alexander Pope, An Essay on Criticism" },
      { text: "In for a penny, in for a pound.", source: "English Proverb (parallel 'in for a p-' sounds)" },
      { text: "Where there's a will, there's a way.", source: "English Proverb (parallel 'w' sounds)" },
      { text: "No pain, no gain.", source: "Common Saying (rhyming parallel clauses)" },
      { text: "Haste makes waste.", source: "English Proverb (rhyming parallel)" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of sound similarity" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "paronomasia",
    name: "Paronomasia",
    alsoKnownAs: "Word Play",
    pronunciation: "par-uh-no-may-zhuh",
    definition: "Pun or wordplay on words that sound alike but differ in meaning. Peacham places this among the figures of words, noting it is a pleasant kind of allusion whereby we play upon the sound of words, making sport with their double significations to delight the ear and sharpen the wit.",
    etymology: "Greek: para (beside) + onoma (name)",
    example: "Ask for me tomorrow, and you shall find me a grave man.",
    exampleSource: "Romeo and Juliet, Act 3, Scene 1",
    additionalExamples: [
      { text: "Put out the light, and then put out the light.", source: "Othello, Act 5, Scene 2" },
      { text: "Your argument is sound, nothing but sound.", source: "Benjamin Franklin (attributed)" },
      { text: "Now is the winter of our discontent Made glorious summer.", source: "Richard III, Act 1, Scene 1" },
      { text: "Time flies like an arrow; fruit flies like a banana.", source: "Groucho Marx (attributed)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of words for witty allusion" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "parrhesia",
    name: "Parrhesia",
    pronunciation: "par-ree-zhuh",
    definition: "Frankness of speech; speaking one's mind boldly without fear of consequence. Peacham places this among figures of liberty, noting it is used when the orator speaketh boldly and freely what he thinketh, without respect of persons, thereby establishing his sincerity and winning trust through honest counsel.",
    etymology: "Greek: pan (all) + rhesis (speech)",
    example: "I must be cruel, only to be kind.",
    exampleSource: "Hamlet, Act 3, Scene 4",
    additionalExamples: [
      { text: "Let me be cruel, not unnatural.", source: "Hamlet, Act 3, Scene 2" },
      { text: "I come to bury Caesar, not to praise him.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "Speak the truth and shame the devil.", source: "Henry IV Part 1, Act 3, Scene 1" },
      { text: "I dare do all that may become a man.", source: "Macbeth, Act 1, Scene 7" }
    ],
    category: "Ethos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of liberty and bold speech" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Foucault, Michel. Fearless Speech (2001)"
    ]
  },
  {
    id: "pathopoeia",
    name: "Pathopoeia",
    alsoKnownAs: "Arousing Emotion",
    pronunciation: "path-oh-pee-uh",
    definition: "Arousing passion or emotion through vivid description or affecting speech. Peacham places this among the most powerful figures of affection, noting it serveth to move the hearts of hearers to any passion, whether of pity, love, fear, hatred, or indignation, by setting before their eyes the very image and feeling of the matter.",
    etymology: "Greek: pathos (suffering) + poiein (to make)",
    example: "If we fail, then the whole world, including all that we have known and cared for, will sink into the abyss of a new Dark Age made more sinister, and perhaps more protracted, by the lights of perverted science.",
    exampleSource: "Winston Churchill, 'Their Finest Hour' (1940)",
    additionalExamples: [
      { text: "Friends, Romans, countrymen, lend me your ears.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "O, what a fall was there, my countrymen!", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "How sharper than a serpent's tooth it is To have a thankless child!", source: "King Lear, Act 1, Scene 4" },
      { text: "If you have tears, prepare to shed them now.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "The world is so full of a number of things, I'm sure we should all be as happy as kings.", source: "Robert Louis Stevenson, A Child's Garden of Verses (1885)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of affection for moving the passions" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ],
    faqs: [
      { question: "What is pathopoeia?", answer: "Pathopoeia (from Greek: pathos, feeling + poiein, to make) is the figure of arousing strong emotion in the audience through vivid, affecting speech or description. Peacham called it one of the most powerful figures of affection, noting it 'serveth to move the hearts of hearers to any passion — whether of pity, love, fear, hatred, or indignation — by setting before their eyes the very image and feeling of the matter.' It is rhetoric at its most emotionally ambitious." },
      { question: "How is pathopoeia different from other emotional figures?", answer: "Many figures produce emotional effects as a side effect of their structure. Pathopoeia is specifically designed and deployed to arouse emotion as its primary purpose. It is the figure of deliberate emotional manipulation — in the best sense. Churchill's 'If we fail, then the whole world...will sink into the abyss of a new Dark Age made more sinister by the lights of perverted science' uses pathopoeia to inspire dread, solidarity, and determination simultaneously." },
      { question: "How does Antony use pathopoeia in Julius Caesar?", answer: "Mark Antony's entire funeral oration is a masterpiece of pathopoeia. 'If you have tears, prepare to shed them now' directly addresses the audience's emotions — it is almost a stage direction for feeling. Then he produces Caesar's mantle, points to each gash, names each conspirator. Each detail is carefully chosen for maximum pathos: the mantle is a personal object, the wounds are individual betrayals, the names are familiar. The emotion is manufactured with rhetorical precision." },
      { question: "What techniques create pathopoeia?", answer: "Vivid sensory detail (enargeia), the figure of ethopoeia (voice-giving to suffering persons), direct address to the audience's feelings ('if you have tears'), tragic narrative, accumulation of affecting detail, and the use of charged, evocative language all contribute to pathopoeia. The figure is not a single device but a strategy — the deployment of multiple smaller figures to build an overwhelming emotional effect that moves the audience to a specific response." },
      { question: "How do you write about pathopoeia in an exam essay?", answer: "Identify the specific techniques being used to arouse emotion — the vivid details, the direct appeals, the charged vocabulary — and explain what emotion each is designed to produce. Then ask whether the emotion is earned or manipulated. The most powerful pathopoeia makes the audience feel that their emotion is a reasonable response to reality; the most cynical uses it to bypass rational judgement. The distinction is often what separates rhetoric from propaganda." }
    ]
  },
  {
    id: "personification",
    name: "Personification",
    alsoKnownAs: "Prosopopoeia",
    pronunciation: "per-son-ih-fih-KAY-shun",
    definition: "Attributing human qualities, emotions, or actions to non-human things, abstract ideas, or inanimate objects. Peacham lists this among the most vivid figures of description, noting it serveth to give life and presence to absent or abstract things, making the imagination of the hearer far more affected than any plain statement could achieve.",
    etymology: "Latin: persona (person, mask) + facere (to make)",
    example: "Death, be not proud, though some have called thee Mighty and dreadful, for thou art not so.",
    exampleSource: "John Donne, Holy Sonnet 10 (c. 1609)",
    additionalExamples: [
      { text: "Is this a dagger which I see before me, The handle toward my hand?", source: "Macbeth, Act 2, Scene 1" },
      { text: "O, pardon me, thou bleeding piece of earth, That I am meek and gentle with these butchers!", source: "Julius Caesar, Act 3, Scene 1" },
      { text: "Because I could not stop for Death – He kindly stopped for me – The Carriage held but just Ourselves – And Immortality.", source: "Emily Dickinson, Because I Could Not Stop for Death (c. 1863)" },
      { text: "The fog comes on little cat feet. It sits looking over harbour and city on silent haunches and then moves on.", source: "Carl Sandburg, Fog (1916)" },
      { text: "Time, you old gipsy man, Will you not stay, Put up your caravan just for one day?", source: "Ralph Hodgson, Time, You Old Gipsy Man (1917)" },
      { text: "Nature's first green is gold, Her hardest hue to hold.", source: "Robert Frost, Nothing Gold Can Stay (1923)" },
      { text: "Stealthy, crouching, the tide came in.", source: "D.H. Lawrence" },
      { text: "The wind was a torrent of darkness among the gusty trees, The moon was a ghostly galleon tossed upon cloudy seas.", source: "Alfred Noyes, The Highwayman (1906)" }
    ],
    category: "Pathos",
    difficulty: "Apprentice",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under Prosopopoeia — giving voice, life, and human qualities to absent or non-human things" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Counterfeit in Personation'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)",
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is personification?", answer: "Personification (from the classical term prosopopoeia) is the attribution of human qualities, emotions, or actions to non-human things — animals, objects, abstract ideas, or natural forces. When Donne writes 'Death, be not proud', he addresses Death as if it were a person capable of arrogance and capable of being humbled. Peacham noted it 'giveth life and presence to absent or abstract things'." },
      { question: "What is the difference between personification and metaphor?", answer: "All personification is a type of metaphor, but not all metaphors are personification. Personification specifically attributes human characteristics — emotions, speech, intentions, physical actions — to non-human things. A metaphor might say 'the storm is a monster'; personification goes further: 'the storm raged and wept and finally surrendered'. The key marker is human qualities or behaviours applied to the non-human." },
      { question: "Why do writers use personification?", answer: "Personification makes the abstract tangible and the impersonal emotional. It guides the reader's response by framing forces of nature, death, time, or society as characters with intentions and feelings. Saying 'Time steals' implies something more sinister and urgent than 'time passes'. Peacham emphasised that it makes the imagination 'far more affected' than plain description." },
      { question: "How do you analyse personification in GCSE English set texts?", answer: "In Macbeth, 'sleep' is personified as something that 'knits up the ravell'd sleeve of care' — sleep becomes a caring, skilled craftsperson, which makes Macbeth's inability to sleep feel like a profound loss. In A Christmas Carol, cold and darkness behave with almost malevolent purpose. For each example, explain what human quality is applied and what this makes the reader feel about the abstract thing or force in question." },
      { question: "How is personification different from apostrophe?", answer: "Personification assigns human qualities to non-human things. Apostrophe is the act of addressing them directly. The two often appear together — 'O Death, be not proud' is both personification (Death has pride) and apostrophe (Death is directly addressed). But you can have personification without apostrophe ('death crept closer') and apostrophe without personification ('O moon, shine down on me')." }
    ]
  },
  {
    id: "periphrasis",
    name: "Periphrasis",
    pronunciation: "puh-rif-ruh-sis",
    definition: "Substitution of a descriptive word or phrase for a proper name, or the use of many words where fewer would suffice to describe something with greater elegance or emphasis. Peacham notes this figure serveth when we express a thing not by its proper name but by some circumstance or description belonging unto it, thereby amplifying the dignity or diminishing the baseness of our subject.",
    etymology: "Greek: peri (around) + phrazein (to declare)",
    example: "When that the general is not like the hive To whom the foragers shall all repair...",
    exampleSource: "Troilus and Cressida, Act 1, Scene 3",
    additionalExamples: [
      { text: "The luminary of the day (for the sun).", source: "Classical Rhetoric" },
      { text: "The winged messenger of heaven (for an angel).", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "The almighty dollar.", source: "Washington Irving" },
      { text: "That orbed maiden with white fire laden (for the moon).", source: "Shelley, The Cloud" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under Tropes of Words as circumlocution" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Figure of Ambage'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "perissologia",
    name: "Perissologia",
    pronunciation: "puh-ris-uh-loh-jee-uh",
    definition: "Superfluity of words; pleonasm. Peacham warns against this vice in speech, noting it is a heaping together of many words to small purpose, using more than necessary to express a thing, thereby tiring the hearer and obscuring the sense with needless abundance.",
    etymology: "Greek: perissos (excessive) + logos (word)",
    example: "He is dead and gone, lady, he is dead and gone; at his head a grass-green turf, at his heels a stone.",
    exampleSource: "Hamlet, Act 4, Scene 5 (Shakespeare)",
    additionalExamples: [
      { text: "Free gift.", source: "Common Usage" },
      { text: "Past history.", source: "Common Usage" },
      { text: "The widow woman.", source: "1 Kings 17:9 (KJV)" },
      { text: "Return back again.", source: "Common Usage" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among vices of excess in speech" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "philophronesis",
    name: "Philophronesis",
    pronunciation: "fil-oh-froh-nee-sis",
    definition: "Pacifying someone with gentle speech. Peacham places this among figures of mildness, noting it serveth to appease one that is angry or offended by using gentle, courteous, and friendly words, thereby winning favour through sweet persuasion rather than force of argument.",
    etymology: "Greek: philophronesis (friendliness)",
    example: "Good night, sweet prince.",
    exampleSource: "Hamlet, Act 5, Scene 2",
    additionalExamples: [
      { text: "Fear not, little flock; for it is your Father's good pleasure.", source: "Luke 12:32 (KJV)" },
      { text: "Be not afraid, Abram: I am thy shield.", source: "Genesis 15:1 (KJV)" },
      { text: "My gentle Puck, come hither.", source: "A Midsummer Night's Dream, Act 2, Scene 1" },
      { text: "Sweet prince, now sleep in peace.", source: "Renaissance Drama" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of mildness and appeasement" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "pleonasm",
    name: "Pleonasm",
    alsoKnownAs: "Redundancy",
    pronunciation: "plee-uh-naz-um",
    definition: "Use of more words than necessary to convey meaning, whether for emphasis or through redundancy. Peacham lists this among figures that add fullness to speech, noting that while excess may be a vice in common speech, the orator may employ it purposefully for emphasis, as when we say 'I saw it with mine own eyes' to strengthen the testimony.",
    etymology: "Greek: pleonasmos (excess)",
    example: "This was the most unkindest cut of all.",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    additionalExamples: [
      { text: "More worser.", source: "Common Usage" },
      { text: "True facts.", source: "Common Usage" },
      { text: "The condemned guilty person.", source: "Legal Usage" },
      { text: "Burning fire.", source: "Classical Poetry" }
    ],
    category: "Grammar",
    difficulty: "Scholar",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of fullness and redundancy" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "ploce",
    name: "Ploce",
    pronunciation: "ploh-see",
    definition: "Repetition of a word with a new or specified sense, or with pregnant reference to its special significance. Peacham places this among figures of repetition, noting it is a form of doubling wherein the same word is repeated but with an emphatic or intensified meaning, weaving the repeated term more tightly into the fabric of discourse.",
    etymology: "Greek: ploke (weaving)",
    example: "Put out the light, and then put out the light.",
    exampleSource: "Othello, Act 5, Scene 2",
    additionalExamples: [
      { text: "But love is blind, and lovers cannot see / The pretty follies that themselves commit.", source: "The Merchant of Venice, Act 2, Scene 6" },
      { text: "Who dares do more is none. (I dare do all that may become a man.)", source: "Macbeth, Act 1, Scene 7" },
      { text: "O, then I see Queen Mab hath been with you... Queen Mab... the fairies' midwife.", source: "Romeo and Juliet, Act 1, Scene 4" },
      { text: "The quality of mercy is not strained... mercy seasons justice.", source: "The Merchant of Venice, Act 4, Scene 1" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of repetition with intensified meaning" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ],
    faqs: [
      { question: "What is ploce?", answer: "Ploce (from Greek: weaving) is the repetition of a word with a new or specified sense — the same word returns, but with intensified or shifted meaning. Peacham described it as a form of doubling in which the repeated term is 'woven more tightly into the fabric of discourse.' 'Put out the light, and then put out the light' (Othello, Act 5) repeats 'light' — first the candle's physical flame, then the metaphorical light of Desdemona's life." },
      { question: "How is ploce different from simple repetition?", answer: "Simple repetition emphasises through recurrence. Ploce requires the second use of the word to carry a distinct or deepened meaning — the repetition is also a semantic shift. In 'Put out the light, and then put out the light', the first 'light' is literal (the candle) and the second is metaphorical (Desdemona's life). If both uses meant exactly the same thing, it would be epizeuxis or another figure, not ploce." },
      { question: "What is the most famous example of ploce in Shakespeare?", answer: "'Put out the light, and then put out the light' (Othello, Act 5, Scene 2) is the definitive example. Othello speaks it as he prepares to kill Desdemona — the repetition enacts his terrible pause, his horror at what he is about to do. The first 'light' is the candle he can relight; the second is the life he cannot restore. The gap between the two meanings is Othello's understanding of the irreversibility of murder." },
      { question: "How do you identify ploce in a text?", answer: "Look for the same word appearing twice in close succession, and then test whether the two uses mean exactly the same thing. If the second occurrence carries a new shade of meaning, extension, or metaphorical depth that the first did not have, it is ploce. The key question is: has the word changed in transit? If yes, that is ploce. If the word means the same both times, look to other repetition figures." },
      { question: "How do you analyse ploce in an essay?", answer: "Identify the two meanings of the repeated word and explain what the gap between them reveals. The shift in meaning often enacts a shift in understanding — the character hears their own word and discovers something in it they had not fully faced. In Othello's case, ploce is a figure of self-knowledge: the repetition forces him to confront the difference between extinguishing a candle and extinguishing a life." }
    ]
  },
  {
    id: "polyptoton",
    name: "Polyptoton",
    alsoKnownAs: "Word Form Variation",
    pronunciation: "pol-ip-toh-ton",
    definition: "Repetition of words derived from the same root but in different grammatical forms or cases. Peacham places this among figures of words, noting it is an elegant kind of repetition wherein words of the same stock and kindred are varied in their terminations, as when we say 'love' and 'lover,' or 'judge' and 'judgment,' thereby strengthening the bond between related ideas.",
    etymology: "Greek: poly (many) + ptotos (falling/case)",
    example: "With eager feeding food doth choke the feeder.",
    exampleSource: "Richard II, Act 2, Scene 1",
    additionalExamples: [
      { text: "Love is not love Which alters when it alteration finds.", source: "Sonnet 116" },
      { text: "Please, if you please; Please you, we'll not displease.", source: "Classical Rhetoric" },
      { text: "Judge not, that ye be not judged.", source: "Matthew 7:1 (KJV)" },
      { text: "Beggar that I am, I am even poor in thanks.", source: "Hamlet, Act 2, Scene 2" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of words for varied repetition" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "polysyndeton",
    name: "Polysyndeton",
    alsoKnownAs: "Many Conjunctions",
    pronunciation: "pol-ee-sin-di-ton",
    definition: "The use of several conjunctions in close succession, especially where some might be omitted. Peacham notes this figure is contrary to Asyndeton, and serveth to make speech slow and weighty, binding each part to the next with deliberate force, as though each item in the catalogue deserves its own moment of attention and emphasis.",
    etymology: "Greek: poly (many) + syndeton (bound together)",
    example: "If there be cords, or knives, Poison, or fire, or suffocating streams, I'll not endure it.",
    exampleSource: "Othello, Act 3, Scene 3",
    additionalExamples: [
      { text: "And Joshua, and all Israel with him, and the people, and the elders, and the judges, and the officers.", source: "Joshua 8:33 (KJV)" },
      { text: "I said in my haste, All men are liars.", source: "Psalm 116:11 (KJV)" },
      { text: "And the rain descended, and the floods came, and the winds blew.", source: "Matthew 7:25 (KJV)" },
      { text: "Sins and crimes and follies and misfortunes and errors.", source: "Classical Rhetoric" },
      { text: "I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well.", source: "Psalm 139:14 (KJV)" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed as contrary to Asyndeton among figures of connection" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "pragmatographia",
    name: "Pragmatographia",
    pronunciation: "prag-mat-uh-graf-ee-uh",
    definition: "Vivid description of an action or event. Peacham places this among figures of description, noting it serveth when we set forth an action in such lively manner that the hearer seemeth not to hear but to see it performed before his eyes, thereby moving the affections most powerfully.",
    etymology: "Greek: pragma (deed) + graphein (to write)",
    example: "Once more unto the breach, dear friends, once more; Or close the wall up with our English dead! In peace there's nothing so becomes a man As modest stillness and humility: But when the blast of war blows in our ears, Then imitate the action of the tiger.",
    exampleSource: "Henry V, Act 3, Scene 1",
    additionalExamples: [
      { text: "The shrill trump, The spirit-stirring drum, the ear-piercing fife, The royal banner, and all quality, Pride, pomp and circumstance of glorious war!", source: "Othello, Act 3, Scene 3" },
      { text: "Now entertain conjecture of a time When creeping murmur and the poring dark Fills the wide vessel of the universe.", source: "Henry V, Act 4, Prologue" },
      { text: "Confusion now hath made his masterpiece! Most sacrilegious murder hath broke ope The Lord's anointed temple.", source: "Macbeth, Act 2, Scene 3" },
      { text: "The multitudinous seas incarnadine, Making the green one red.", source: "Macbeth, Act 2, Scene 2" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of description for actions" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is pragmatographia?", answer: "Pragmatographia (from Greek: pragma, deed + graphein, to write) is the vivid description of an action or event — not just what happened, but how it felt, looked, and sounded, set before the reader's imagination so vividly that they seem to see it performed. Peacham noted it 'moveth the affections most powerfully' when the action is described with enough sensory and emotional detail to feel immediate and present." },
      { question: "What is the most famous example of pragmatographia in Shakespeare?", answer: "Henry V's 'Once more unto the breach, dear friends' (Act 3, Scene 1) is pragmatographia in action: the speech describes the action of battle so vividly — 'the blast of war', 'the tiger', 'the sinews stiffening the limbs' — that the men hearing it can see and feel the charge before they make it. The description performs the action. Enobarbus's account of Cleopatra on her barge also uses pragmatographia to make an absent scene feel overwhelmingly present." },
      { question: "How is pragmatographia related to enargeia?", answer: "Enargeia is the general figure of vivid description that brings any subject before the mind's eye — a place, a person, a time, an action. Pragmatographia is the specialised form of enargeia focused specifically on actions and events. Just as topographia is vivid place description, chronographia is vivid time description, and effictio is vivid person description, pragmatographia is vivid action description. All are species of the genus enargeia." },
      { question: "Why is pragmatographia so powerful in drama and rhetoric?", answer: "Drama is the art of showing rather than telling — and pragmatographia is the literary equivalent. When an audience cannot see the action (because it happened offstage, or in the past, or on a battlefield too large to stage), vivid narration must substitute. The messenger speeches in Greek tragedy use pragmatographia to make absent catastrophes feel present. In rhetoric, describing the enemy's atrocities in sensory detail moves an audience to anger more effectively than statistics." },
      { question: "How do you analyse pragmatographia in an unseen text?", answer: "Look for passages where an action is described with unusual sensory detail — where the writer goes beyond stating what happened to describing how it looked, sounded, moved, or felt. Ask: does the description make the action feel present rather than merely reported? What specific details create that immediacy? In GCSE non-fiction analysis, look for journalists or speechmakers who describe events in the present tense with immediate sensory details — this is pragmatographia being used persuasively." }
    ]
  },
  {
    id: "procatalepsis",
    name: "Procatalepsis",
    alsoKnownAs: "Anticipating Objections",
    pronunciation: "proh-kat-uh-lep-sis",
    definition: "Anticipating an objection and answering it. Peacham places this among figures of preoccupation, noting it serveth when the orator foreseeth what may be objected against him and answereth it before it be spoken, thereby removing obstacles and strengthening his argument against assault.",
    etymology: "Greek: prokatalepsis (anticipation)",
    example: "You may say I am a dreamer, but I am not the only one.",
    exampleSource: "John Lennon, 'Imagine' (1971)",
    additionalExamples: [
      { text: "Some will object that I am no soldier; but was Cicero?", source: "Classical Rhetoric" },
      { text: "But you will say, these are but words.", source: "Renaissance Oratory" },
      { text: "But some man will say, How are the dead raised up?", source: "1 Corinthians 15:35 (KJV)" },
      { text: "Thou wilt say then, The branches were broken off.", source: "Romans 11:19 (KJV)" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of preoccupation and anticipation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "proclees",
    name: "Proclees",
    alsoKnownAs: "Challenge to Adversary",
    pronunciation: "proh-kleez",
    definition: "Challenging or provoking an adversary; issuing a challenge to combat or disputation. Peacham places this among figures of vehement speech, noting it serveth when the speaker challengeth his enemy to prove their case or meet him in contest, expressing bold confidence in one's own cause.",
    etymology: "Greek: proklesis (challenge)",
    example: "I dare do all that may become a man; Who dares do more is none.",
    exampleSource: "Macbeth, Act 1, Scene 7",
    additionalExamples: [
      { text: "Come, let me clutch thee. I have thee not, and yet I see thee still.", source: "Macbeth, Act 2, Scene 1" },
      { text: "Lay on, Macduff, And damn'd be him that first cries, 'Hold, enough!'", source: "Macbeth, Act 5, Scene 8" },
      { text: "Turn, hell-hound, turn!", source: "Macbeth, Act 5, Scene 8" },
      { text: "Come forth, coward!", source: "Classical Challenge" },
      { text: "Make my day.", source: "Clint Eastwood, Sudden Impact (1983)" },
      { text: "You want a piece of me?", source: "Common Modern Challenge (Colloquial)" }
    ],
    category: "Pathos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of challenge and provocation" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "prolepsis",
    name: "Prolepsis",
    alsoKnownAs: "Anticipation",
    pronunciation: "proh-lep-sis",
    definition: "Speaking of something future as if already done or existing. Peacham notes this figure is an anticipation whereby we represent that which is to come as though it were already present or past, thereby expressing certainty of expectation or the inevitability of what must follow.",
    etymology: "Greek: prolepsis (anticipation)",
    example: "I am dead, Horatio.",
    exampleSource: "Hamlet, Act 5, Scene 2 (before he is actually dead)",
    additionalExamples: [
      { text: "He's dead as earth.", source: "Hamlet, Act 4, Scene 1" },
      { text: "I am slain! The gods do mean to strike me dead.", source: "Classical Tragedy" },
      { text: "We have built the city that shall stand forever.", source: "Classical Rhetoric" },
      { text: "Tomorrow we celebrate our victory.", source: "Renaissance Drama" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of anticipation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "prosopographia",
    name: "Prosopographia",
    pronunciation: "pros-uh-poh-graf-ee-uh",
    definition: "Description of a person's face or looks. Peacham places this among figures of description, noting it serveth to portray the outward appearance and countenance of a person with such particularity that the hearer may behold their very form and feature as if painted before the eyes.",
    etymology: "Greek: prosopon (face) + graphein (to write)",
    example: "The barge she sat in, like a burnish'd throne, Burn'd on the water... For her own person, It beggar'd all description: she did lie In her pavilion, cloth-of-gold of tissue, O'erpicturing that Venus where we see The fancy outwork nature.",
    exampleSource: "Shakespeare, Antony and Cleopatra, Act 2, Scene 2",
    additionalExamples: [
      { text: "Age cannot wither her, nor custom stale Her infinite variety.", source: "Antony and Cleopatra, Act 2, Scene 2" },
      { text: "Her cheek so rare a white was on, No daisy makes comparison.", source: "Ben Jonson, Celebration of Charis" },
      { text: "With grave aspect he rose, and in his rising seemed A pillar of state.", source: "Milton, Paradise Lost" },
      { text: "A countenance more in sorrow than in anger.", source: "Hamlet, Act 1, Scene 2" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of description for persons" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is prosopographia?", answer: "Prosopographia (from Greek: prosopon, face + graphein, to write) is the vivid description of a person's face, appearance, and countenance — their expression, colouring, bearing, and visible character. Peacham placed it among the figures of description, noting it portrays the person 'with such particularity that the hearer may behold their very form and feature as if painted before the eyes.' Enobarbus's description of Cleopatra is its greatest expression in English." },
      { question: "What is the most famous example of prosopographia in Shakespeare?", answer: "'A form indeed, where every god did seem to set his seal / To give the world assurance of a man' (Hamlet, Act 3, Scene 4) — Gertrude's portrait of Old Hamlet through Hamlet's description is prosopographia: the face and bearing of the dead king are described so vividly they challenge Claudius's living presence. 'A countenance more in sorrow than in anger' (Hamlet, Act 1, Scene 2) is a more compressed version — the whole person captured in a single description of expression." },
      { question: "How is prosopographia different from effictio?", answer: "Prosopographia specifically describes the face and expression — the countenance, features, and colouring that make a person identifiable and reveal their inner state. Effictio is the broader figure of full physical description from head to foot. A prosopographia captures a face; an effictio describes the whole person. Many literary descriptions combine both, using the face as the emotional centre and adding bearing, dress, and manner for the complete portrait." },
      { question: "How does prosopographia work in characterisation?", answer: "A well-crafted face description does not merely identify a character — it reveals their inner life. 'A countenance more in sorrow than in anger' (Hamlet) describes Old Hamlet's ghost through the one feature that matters morally: his expression is grief, not wrath. This matters enormously for the play — it tells us the murder was a wrong done to the dead man, not just a political crime. The description of the face is an act of moral characterisation." },
      { question: "How do you write about prosopographia in an essay?", answer: "Identify the specific facial or physical features described and ask what they reveal about the person's inner state, character, or significance. Physical description in literature is never neutral: the writer chooses what to describe and how based on what they want the reader to understand about the person. Ask: what does this face communicate about who this person is? What feelings or qualities does the description make visible on the surface of the body?" }
    ]
  },
  {
    id: "prosopopoeia",
    name: "Prosopopoeia (Personification)",
    pronunciation: "pros-uh-poh-pee-uh",
    definition: "Personification; or introducing an imaginary or absent person as speaking. Peacham treats this as one of the most powerful figures of affection, noting it serveth when we feign a person and make them speak, or give voice to things without life, thereby moving the hearer with wonderful force as though the very walls or cities cried out.",
    etymology: "Greek: prosopon (person) + poiein (to make)",
    example: "O England! model to thy inward greatness, like little body with a mighty heart, what mightst thou do, that honour would thee do!",
    exampleSource: "Henry V, Act 2, Prologue (Shakespeare)",
    additionalExamples: [
      { text: "Death speaks: 'I will come for all men.'", source: "Medieval Drama" },
      { text: "What would Rome say if she could see us now?", source: "Cicero, Philippics" },
      { text: "Let Wisdom speak her ancient truths.", source: "Proverbs 8:1 (KJV)" },
      { text: "Methinks I hear the voice of Virtue crying.", source: "Renaissance Allegory" },
      { text: "Season of mists and mellow fruitfulness, Close bosom-friend of the maturing sun", source: "Keats, To Autumn" }
    ],
    category: "Pathos",
    difficulty: "Master",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of affection as most powerful" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Counterfait in personation'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Paxson, James J. The Poetics of Personification (1994)"
    ]
  },
  {
    id: "prosthesis",
    name: "Prosthesis",
    pronunciation: "pros-thuh-sis",
    definition: "Adding a letter or syllable to the beginning of a word. Peacham lists this among figures of metaplasmus, noting it is the addition of a letter or syllable to the beginning of a word, often employed by poets for the sake of metre or to give archaic dignity to their verse.",
    etymology: "Greek: prosthesis (addition)",
    example: "Beweep (for weep)",
    exampleSource: "Sonnet 29",
    additionalExamples: [
      { text: "Beloved (for loved).", source: "Biblical Usage" },
      { text: "Yclept (for called).", source: "Spenser, The Faerie Queene" },
      { text: "Askance (for stance).", source: "Classical Poetry" },
      { text: "Avaunt (for vaunt/advance).", source: "Elizabethan Drama" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of metaplasmus" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is prosthesis in rhetoric?", answer: "Prosthesis (from Greek: adding in front) is the addition of a sound or syllable to the beginning of a word — the opposite of apocope which cuts from the end. Peacham listed it among the figures of metaplasmus, noting it is 'often employed by poets for the sake of metre or to give archaic dignity to their verse.' 'Beweep' (for 'weep', Sonnet 29), 'yclept' (for 'called', Spenser), 'beloved' (for 'loved') are all prosthesis." },
      { question: "Why do poets use prosthesis?", answer: "Prosthesis primarily serves metrical needs — adding a syllable to a word that is too short to fit the verse pattern. In iambic pentameter, a monosyllabic word in the wrong position can disrupt the rhythm; adding a prefix like 'be-' or 'a-' creates the needed syllable. It also creates an archaic or elevated register: 'yclept' (from Old English) gives Spenser a deliberately antique flavour that 'called' would not. The added syllable is never just convenience — it also shapes tone." },
      { question: "Is prosthesis still used in modern English?", answer: "More than we realise. 'Alive' (for 'live'), 'awake' (for 'wake'), 'around' (for 'round'), 'ahead' (for 'head as direction') all began as prosthetic additions that became permanent. Many prefixes began as prosthesis — 'be-' words like 'beware', 'become', 'believe' all add the prefix to an existing root. In poetry, e.e. cummings and other modernists revived deliberate prosthesis as an expressive device." },
      { question: "How is prosthesis different from apocope and syncope?", answer: "All three are metaplasmus figures — changes to the form of words. Prosthesis adds to the beginning; apocope cuts from the end ('oft' for 'often'); syncope cuts from the middle ('ne'er' for 'never', 'o'er' for 'over'). Together they give Elizabethan and Renaissance poets a toolkit for adjusting syllable counts to fit the metre while maintaining the richness and dignity of their language." },
      { question: "How do you identify prosthesis in a text?", answer: "Look for words with an added prefix that seems to serve rhythm or create an archaic flavour rather than changing the meaning. In poetry, check whether the word fits the metre: if removing the prefix would leave a shorter word with the same meaning that would disrupt the line's rhythm, prosthesis is likely. Words beginning with 'be-', 'a-', 'y-' (as in 'yclept') in older poetry are common sites." }
    ]
  },
  {
    id: "protrope",
    name: "Protrope",
    alsoKnownAs: "Exhortation to Action",
    pronunciation: "proh-troh-pee",
    definition: "Exhorting or urging to action; an earnest appeal to act. Peacham places this among figures of exhortation, noting it serveth when the speaker stirreth up his hearers to action, encouraging, inciting, and spurring them forward with passionate appeal.",
    etymology: "Greek: protrope (urging forward)",
    example: "Once more unto the breach, dear friends, once more; Or close the wall up with our English dead!",
    exampleSource: "Henry V, Act 3, Scene 1",
    additionalExamples: [
      { text: "Screw your courage to the sticking-place, And we'll not fail.", source: "Macbeth, Act 1, Scene 7" },
      { text: "Cry 'Havoc,' and let slip the dogs of war!", source: "Julius Caesar, Act 3, Scene 1" },
      { text: "Rise up, O men of God!", source: "William Merrill, Hymn (1911)" },
      { text: "Ask not what your country can do for you—ask what you can do for your country.", source: "John F. Kennedy, Inaugural Address (1961)" },
      { text: "Just do it.", source: "Nike Slogan (1988)" },
      { text: "Carpe diem. Seize the day, boys. Make your lives extraordinary.", source: "John Keating, Dead Poets Society (1989)" }
    ],
    category: "Ethos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of exhortation and incitement" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "proverb",
    name: "Proverb",
    pronunciation: "pro-verb",
    definition: "A short popular saying, usually of unknown and ancient origin, that expresses effectively some common truth or useful thought. Peacham values proverbs highly among rhetorical ornaments, noting they carry the weight of ancient wisdom and common experience, lending authority to speech through their venerable age and universal acceptance.",
    etymology: "Latin: proverbium (proverb)",
    example: "All's well that ends well.",
    exampleSource: "All's Well That Ends Well",
    additionalExamples: [
      { text: "To thine own self be true.", source: "Hamlet, Act 1, Scene 3" },
      { text: "Pride goeth before destruction.", source: "Proverbs 16:18 (KJV)" },
      { text: "Discretion is the better part of valour.", source: "Henry IV Part 1, Act 5, Scene 4" },
      { text: "There's many a slip 'twixt the cup and the lip.", source: "Traditional Saying" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to Sententia and Gnome" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Erasmus", work: "Adagia", year: "1500" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Mieder, Wolfgang. Proverbs: A Handbook (2004)"
    ]
  },
  {
    id: "pun",
    name: "Pun (Paronomasia)",
    pronunciation: "pun",
    definition: "Use of similar sounding words to create a double meaning. Peacham treats this under Paronomasia, noting it is a pleasant kind of allusion whereby we play upon the sound of words that differ but little, making sport with their double significations to sharpen the wit and delight the understanding.",
    etymology: "Greek: para (beside) + onoma (name)",
    example: "Ask for me tomorrow, and you shall find me a grave man.",
    exampleSource: "Romeo and Juliet, Act 3, Scene 1",
    additionalExamples: [
      { text: "Your argument is sound, nothing but sound.", source: "Benjamin Franklin (attributed)" },
      { text: "Golden lads and girls all must, As chimney-sweepers, come to dust.", source: "Cymbeline, Act 4, Scene 2 ('dust' as death and as soot)" },
      { text: "Every why hath a wherefore.", source: "The Comedy of Errors, Act 2, Scene 2" },
      { text: "We must all hang together, or most assuredly we shall all hang separately.", source: "Benjamin Franklin (attributed)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to Paronomasia under figures of words" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "pysma",
    name: "Pysma",
    pronunciation: "piz-muh",
    definition: "Asking a series of questions requiring diverse answers. Peacham places this among figures of interrogation, noting it serveth when the orator putteth forth many questions together, demanding answer to each, thereby pressing the matter home with accumulated force of inquiry.",
    etymology: "Greek: pysma (question)",
    example: "Have you eyes? Could you on this fair mountain leave to feed, and batten on this moor?",
    exampleSource: "Hamlet, Act 3, Scene 4 (Shakespeare)",
    additionalExamples: [
      { text: "Who is here so base that would be a bondman? Who is here so rude that would not be a Roman?", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "What's Montague? it is nor hand, nor foot, Nor arm, nor face.", source: "Romeo and Juliet, Act 2, Scene 2" },
      { text: "Lord, who shall abide in thy tabernacle? who shall dwell in thy holy hill?", source: "Psalm 15:1 (KJV)" },
      { text: "Art thou afeard To be the same in thine own act and valour?", source: "Macbeth, Act 1, Scene 7" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of interrogation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  // R
  {
    id: "restrictio",
    name: "Restrictio",
    pronunciation: "ree-strik-she-oh",
    definition: "Making an exception to a previously made statement. Peacham notes this figure serveth when, having spoken generally, we limit or restrain what we have said by adding an exception, thereby refining our meaning and showing precision of thought.",
    etymology: "Latin: restrictio (restriction)",
    example: "I will do anything for love, but I won't do that.",
    exampleSource: "Meat Loaf (Modern Classic)",
    additionalExamples: [
      { text: "I love you all, save one.", source: "King Lear, Act 1, Scene 1" },
      { text: "All's well that ends well, still the fine's the crown.", source: "All's Well That Ends Well, Act 4, Scene 4" },
      { text: "All things are lawful unto me, but all things are not expedient.", source: "1 Corinthians 6:12 (KJV)" },
      { text: "I could be bounded in a nutshell, and count myself a king of infinite space, were it not that I have bad dreams.", source: "Hamlet, Act 2, Scene 2" }
    ],
    category: "Logos",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of qualification and exception" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  // S
  {
    id: "sarcasmus",
    name: "Sarcasmus",
    alsoKnownAs: "Sarcasm",
    pronunciation: "sar-kaz-mus",
    definition: "Bitter and mocking irony. Peacham places this among figures of bitter taunting, noting it is a scornful gibe or biting jest whereby we rend and tear the reputation of our adversary with sharp and bitter words, the very name signifying to tear flesh like dogs.",
    etymology: "Greek: sarkazein (to tear flesh)",
    example: "I am not bound to please thee with my answer.",
    exampleSource: "The Merchant of Venice, Act 4, Scene 1 (Shakespeare)",
    additionalExamples: [
      { text: "And Brutus is an honourable man.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "I am a man More sinn'd against than sinning.", source: "King Lear, Act 3, Scene 2" },
      { text: "O, what a goodly outside falsehood hath!", source: "The Merchant of Venice, Act 1, Scene 3" },
      { text: "Et tu, Brute?", source: "Julius Caesar, Act 3, Scene 1" }
    ],
    category: "Ethos",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of bitter taunting" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Bitter Taunt'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ],
    faqs: [
      { question: "What is sarcasmus?", answer: "Sarcasmus is bitter, mocking irony — the sharp, contemptuous taunt. Peacham placed it among figures of bitter taunting, noting 'the very name signifieth to tear flesh like dogs.' While irony and antiphrasis can be gentle or playful, sarcasmus is cutting and hostile. Antony's repeated 'And Brutus is an honourable man' becomes sarcasmus as it accumulates — each repetition more savagely contemptuous than the last." },
      { question: "What is the difference between sarcasmus and irony?", answer: "Irony is the broader figure — saying one thing and meaning another, whether gently, playfully, or sharply. Sarcasmus is specifically bitter, contemptuous irony — irony with a cutting edge. The distinction is one of emotional temperature: irony can be warm and affectionate; sarcasmus is always hostile. 'You're doing very well' said encouragingly is none of these; said after a blunder with evident contempt it becomes sarcasmus." },
      { question: "How is sarcasmus used in Shakespeare's plays?", answer: "Shakespeare gives sarcasmus most often to characters in extremes of contempt or betrayal. Antony's funeral oration is the set-piece, but smaller moments are equally pointed: 'O, what a goodly outside falsehood hath!' (Merchant of Venice) is sarcasmus aimed at the hypocrisy of appearances. Iago's sarcasmus is most dangerous because it appears sincere — his biting mockery of Cassio and Roderigo is disguised as friendly candour." },
      { question: "What is the psychological effect of sarcasmus on an audience?", answer: "Sarcasmus invites the audience to share the speaker's contempt for the target. When Antony mocks Brutus's 'honour', the audience is pulled into a conspiracy of superior knowledge — they know what Brutus really is, and the sarcasm validates that knowledge. This creates an us-vs-them dynamic: those who understand the sarcasm versus those who take it literally. The figure is simultaneously a mockery of its target and a flattery of its audience." },
      { question: "How do you analyse sarcasmus in an exam answer?", answer: "Identify the gap between the words used and the speaker's evident attitude, and explain what the bitterness of the irony reveals. Sarcasmus is never neutral — it expresses contempt, betrayal, or outrage. Ask: who is being targeted, and why does the speaker choose mockery rather than direct condemnation? The choice of sarcasm over statement implies that the target is so obviously guilty or foolish that direct attack would be beneath the speaker — a devastating implication in itself." }
    ]
  },
  {
    id: "schesis_onomaton",
    name: "Schesis Onomaton",
    pronunciation: "skee-sis on-uh-may-ton",
    definition: "A sentence constructed only of nouns and adjectives (typically omitting the verb). Peacham notes this figure is a heaping up of substantives and adjectives without any verb expressed, used in moments of high emotion when the speaker is so moved that complete sentences give way to passionate exclamation.",
    etymology: "Greek: schesis (state) + onoma (name)",
    example: "A horse! a horse! my kingdom for a horse!",
    exampleSource: "Richard III, Act 5, Scene 4",
    additionalExamples: [
      { text: "Monstrous! most monstrous!", source: "Renaissance Drama" },
      { text: "Light, light! more light!", source: "Elizabethan Poetry" },
      { text: "Fire! fire! the castle burns!", source: "Classical Tragedy" },
      { text: "Blood! blood! the deed is done!", source: "Renaissance Tragedy" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of grammatical omission" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "sententia",
    name: "Sententia",
    pronunciation: "sen-ten-she-uh",
    definition: "Quoting a maxim or wise saying to apply a general truth to the situation. Peacham esteems this figure highly among ornaments of speech, noting it is the utterance of a general truth drawn from the common experience of mankind, lending weight and authority to our discourse by invoking the wisdom of ages.",
    etymology: "Latin: sententia (opinion)",
    example: "The quality of mercy is not strain'd.",
    exampleSource: "The Merchant of Venice, Act 4, Scene 1",
    additionalExamples: [
      { text: "Neither a borrower nor a lender be.", source: "Hamlet, Act 1, Scene 3" },
      { text: "All that glitters is not gold.", source: "The Merchant of Venice, Act 2, Scene 7" },
      { text: "The love of money is the root of all evil.", source: "1 Timothy 6:10 (KJV)" },
      { text: "Brevity is the soul of wit.", source: "Hamlet, Act 2, Scene 2" }
    ],
    category: "Ethos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of wisdom and moral authority" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Sage Sayer'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" },
      { author: "Erasmus", work: "Adagia", year: "1500" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "semantic-field",
    name: "Semantic Field",
    alsoKnownAs: "Lexical Field",
    pronunciation: "suh-man-tik feeld",
    seoTitle: "Semantic Field: Language Technique (Not Structural) — GCSE Guide | Wit & Word",
    seoDescription: "Semantic field is a language technique, not a structural one. It is a group of related words sharing a theme — e.g. 'battle', 'conflict', 'fight', 'enemy' form a semantic field of war. GCSE definition, Macbeth examples, effect on reader, and how to write about it for top marks.",
    definition: "A group of words that share a common theme or area of meaning, also known as a lexical field. Semantic field is a language technique (not a structural one) — it concerns word choice and vocabulary. Writers use semantic fields to create atmosphere, reinforce themes, or evoke particular ideas through the accumulation of related vocabulary. A text about war might use words like 'battle', 'conflict', 'struggle', 'fight', 'enemy' to build a cohesive semantic field of conflict.",
    etymology: "Greek: semantikos (significant) + Old English: feld (open land)",
    example: "Fair is foul, and foul is fair: Hover through the fog and filthy air.",
    exampleSource: "Macbeth, Act 1, Scene 1",
    faqs: [
      {
        question: "Is semantic field a language or structural technique?",
        answer: "Semantic field is a language technique, not a structural one. It relates to word choice (lexis/diction) — the vocabulary a writer selects. Structural techniques concern the organisation and ordering of a text, such as stanza form, sentence length, or paragraph breaks. When analysing semantic field in an exam, always frame it as part of your language analysis: 'The writer uses a semantic field of [theme] through the words [x], [y], and [z]...'"
      },
      {
        question: "What is the effect of semantic field on the reader?",
        answer: "A semantic field creates a cumulative effect that is more powerful than any single word choice. It can: (1) establish atmosphere and mood — a semantic field of darkness creates a sinister tone; (2) reinforce character identity — a semantic field of light associated with Juliet suggests purity and hope; (3) build tension through repeated associations that accumulate throughout the text; (4) signal a writer's central theme or preoccupation — if blood imagery recurs throughout Macbeth, it tells us guilt and violence are central concerns."
      },
      {
        question: "What is a semantic field in Macbeth?",
        answer: "Shakespeare uses several powerful semantic fields in Macbeth. The semantic field of darkness (night, fog, filthy, dark, shadow, murky, thick) creates a pervasive atmosphere of evil and moral corruption. The semantic field of blood (blood, bloody, bleed, bloodstained, crimson) reinforces the theme of guilt and irreversible violence. The semantic field of unnaturalness (unnatural, disorder, strange, confused) reflects the disruption of the natural order caused by Duncan's murder. These overlapping semantic fields work together to reinforce Macbeth's psychological deterioration."
      },
      {
        question: "Can a semantic field be just two words?",
        answer: "Yes — a semantic field only requires two or more words from the same area of meaning. Even two related words (such as 'cold' and 'dark') begin to establish a semantic field, though the effect is more powerful and easier to identify with three or more. In GCSE exams, aim to identify at least three words from the same semantic field and explain their cumulative effect rather than analysing each word in isolation."
      },
      {
        question: "What is the difference between a semantic field and a motif?",
        answer: "A motif is a recurring image, symbol, or idea throughout a text (for example, blood as a motif in Macbeth). A semantic field is the cluster of related vocabulary words used to create that idea. They often overlap — the motif of blood in Macbeth creates a semantic field of blood-related words — but semantic field focuses specifically on the vocabulary choices, while motif refers to the broader recurring theme or image. In a language analysis exam, you would comment on the semantic field; in a thematic essay, you might discuss the motif."
      }
    ],
    additionalExamples: [
      { text: "Light, brightness, sun, stars, shine, radiant, fair, beauty.", source: "Romeo and Juliet (words associated with Juliet)" },
      { text: "The cold within him froze his old features, nipped his pointed nose, shrivelled his cheek, stiffened his gait.", source: "A Christmas Carol, Stave 1" },
      { text: "Fire and brimstone... furnace... burning... Hell... flames.", source: "Religious rhetoric" },
      { text: "Nature imagery: tree, roots, growth, blossom, wither, decay.", source: "Common literary analysis" },
      { text: "The fog and filthy air... instruments of darkness... murky... midnight.", source: "Macbeth" },
      { text: "A thing of beauty is a joy for ever: its loveliness increases; it will never pass into nothingness.", source: "John Keats, Endymion (1818)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Ferdinand de Saussure", work: "Course in General Linguistics", year: "1916", note: "Foundational work on semantic relationships" },
      { author: "John Lyons", work: "Semantics", year: "1977", note: "Modern treatment of lexical fields" }
    ],
    modernReferences: [
      "Crystal, David. A Dictionary of Linguistics and Phonetics (6th ed., 2008)",
      "Leech, Geoffrey. Semantics: The Study of Meaning (2nd ed., 1981)"
    ]
  },
  {
    id: "sermocinatio",
    name: "Sermocinatio",
    pronunciation: "ser-moh-sin-ay-she-oh",
    definition: "The speaker answers the remarks or questions of a pretended person. Peacham places this among figures of dialogue, noting it serveth when the orator putteth words into the mouth of another and answereth them himself, thereby anticipating objections and making his discourse more lively and persuasive.",
    etymology: "Latin: sermocinari (to discourse)",
    example: "You shall hear Caesar's will. Have patience, gentle friends, I must not read it; it is not meet you know how Caesar loved you.",
    exampleSource: "Julius Caesar, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "'But,' you will say, 'he was ambitious.' And I reply...", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "You ask, 'Where is thy brother?' I answer, 'Am I my brother's keeper?'", source: "Genesis 4:9 (KJV)" },
      { text: "One might object: 'This cannot be done.' I respond: 'All things are possible.'", source: "Classical Rhetoric" },
      { text: "'What is truth?' asked Pilate, and would not stay for an answer.", source: "John 18:38 (adapted)" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of dialogue and impersonation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "simile",
    name: "Simile",
    pronunciation: "sim-uh-lee",
    definition: "Explicit comparison between two things using 'like' or 'as'. Peacham places this among figures of similitude, noting it serveth to make plain a thing obscure, or to amplify and beautify the matter by comparing it to something more excellent.",
    etymology: "Latin: similis (like)",
    example: "My bounty is as boundless as the sea, My love as deep.",
    exampleSource: "Romeo and Juliet, Act 2, Scene 2",
    additionalExamples: [
      { text: "As flies to wanton boys are we to the gods.", source: "King Lear, Act 4, Scene 1" },
      { text: "Death lies on her like an untimely frost upon the sweetest flower of all the field.", source: "Romeo and Juliet, Act 4, Scene 5" },
      { text: "Like as the waves make towards the pebbled shore.", source: "Sonnet 60" },
      { text: "As the hart panteth after the water brooks, so panteth my soul.", source: "Psalm 42:1 (KJV)" },
      { text: "Look like the innocent flower, but be the serpent under't.", source: "Macbeth, Act 1, Scene 5" },
      { text: "Like a bright exhalation in the evening", source: "Henry VIII, Act 3, Scene 2" },
      { text: "Hard and sharp as flint", source: "A Christmas Carol, Stave 1" },
      { text: "Solitary as an oyster", source: "A Christmas Carol, Stave 1" },
      { text: "Like a district of some city in a nightmare", source: "The Strange Case of Dr Jekyll and Mr Hyde, Chapter 4" },
      { text: "In my younger and more vulnerable years my father gave me some advice... 'reserving judgments is a matter of infinite hope'", source: "The Great Gatsby, Chapter 1" },
      { text: "My heart is like a singing bird / Whose nest is in a watered shoot.", source: "Christina Rossetti, A Birthday (1861)" },
      { text: "To me every hour of the light and dark is a miracle.", source: "Walt Whitman, Miracles (1881)" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed as 'Similitudo' under Tropes" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'Resemblance'" },
      { author: "Aristotle", work: "Rhetoric", year: "c. 350 BC" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Ortony, Andrew. Metaphor and Thought (2nd ed., 1993)"
    ],
    faqs: [
      { question: "What is a simile?", answer: "A simile is an explicit comparison between two different things using 'like' or 'as'. It is one of the most frequently tested figures in GCSE English. Whenever a comparison is signalled by 'like' or 'as', that is a simile — for example, 'Hard and sharp as flint' (Dickens, A Christmas Carol) or 'As flies to wanton boys are we to the gods' (King Lear)." },
      { question: "What is the difference between a simile and a metaphor?", answer: "A simile uses 'like' or 'as' to signal the comparison: 'Juliet is like the sun.' A metaphor makes the identification directly, without those words: 'Juliet is the sun.' Both link two unlike things, but a metaphor is more absolute and typically carries greater force. In analysis, note that metaphors assert an identity; similes propose a resemblance." },
      { question: "How do you identify a simile in a text?", answer: "Look for 'like' or 'as' introducing a comparison between two fundamentally different things. Not every use of 'like' or 'as' is a simile — 'She ran as fast as yesterday' is a simple comparison of degree. A simile imports the qualities of one thing onto another: 'Death lies on her like an untimely frost' brings the coldness and finality of frost onto death itself." },
      { question: "How do you analyse a simile in a GCSE English essay?", answer: "Identify the two things being compared, then explain which qualities are transferred. Ask: what does the chosen image reveal about the subject? For 'Hard and sharp as flint' (A Christmas Carol), Dickens compares Scrooge's character to flint — cold, unyielding, but also capable of producing sparks — suggesting both cruelty and a hidden potential for warmth. Always explain the effect on the reader, not just the technique." },
      { question: "Why do writers use similes rather than plain description?", answer: "Henry Peacham noted that a simile 'maketh plain a thing obscure' — it clarifies through comparison. Similes also guide the reader's emotional response by linking the subject to something with known associations. A plain description of grief tells you about grief; 'Grief fills the room up of my absent child' (King John) makes you feel it through the image of physical presence." }
    ]
  },
  {
    id: "solecism",
    name: "Solecism",
    pronunciation: "sol-uh-siz-um",
    definition: "Grammatical mistake or absurdity. Peacham classes this among vices of speech, noting it is a fault in construction whereby the parts of speech are incongruously joined, though poets and dramatists may employ such solecisms for effect or to characterize unlettered speakers.",
    etymology: "Greek: soloikos (speaking incorrectly)",
    example: "This was the most unkindest cut of all (Double Superlative).",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    additionalExamples: [
      { text: "More better (for better).", source: "The Tempest, Act 1, Scene 2" },
      { text: "More larger (for larger).", source: "Common Usage" },
      { text: "I can't get no satisfaction.", source: "Modern Usage (Double Negative)" },
      { text: "He don't know nothing.", source: "Common Usage (Double Negative)" }
    ],
    category: "Grammar",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among vices of construction" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "sorites",
    name: "Sorites",
    pronunciation: "suh-ry-teez",
    definition: "A chain of syllogisms wherein the conclusion of each is the premise of the next. Peacham relates this to figures of logical progression, noting such concatenation of arguments serveth to lead the hearer step by step to an inevitable conclusion, making the reasoning appear irresistible.",
    etymology: "Greek: soros (heap)",
    example: "If once a man indulges himself in murder, very soon he comes to think little of robbing; and from robbing he comes next to drinking and Sabbath-breaking, and from that to incivility and procrastination.",
    exampleSource: "On Murder Considered as one of the Fine Arts, Thomas De Quincey (1827)",
    additionalExamples: [
      { text: "He who controls the spice controls the universe.", source: "Classical Rhetoric" },
      { text: "Love begetteth love, and love begetteth jealousy.", source: "Renaissance Philosophy" },
      { text: "For if ye forgive men their trespasses, your heavenly Father will also forgive you.", source: "Matthew 6:14 (KJV)" },
      { text: "Fear leads to anger, anger leads to hate.", source: "Classical Philosophy" }
    ],
    category: "Logos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of logical connection" },
      { author: "Aristotle", work: "Prior Analytics", year: "c. 350 BC" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "stichomythia",
    name: "Stichomythia",
    pronunciation: "stik-uh-mith-ee-uh",
    definition: "Dialogue in which two characters speak alternate lines of verse. Peacham notes this manner of disputation in single lines was much esteemed by the ancient dramatists, creating a rapid exchange that heightens tension and displays the wit of the speakers in their verbal combat.",
    etymology: "Greek: stichos (row/line) + mythos (speech)",
    example: "QUEEN: Hamlet, thou hast thy father much offended. / HAMLET: Mother, you have my father much offended.",
    exampleSource: "Hamlet, Act 3, Scene 4",
    additionalExamples: [
      { text: "JULIET: Art thou gone so? ROMEO: I must be gone and live.", source: "Romeo and Juliet, Act 3, Scene 5" },
      { text: "RICHARD: Was ever woman in this humour woo'd? / Was ever woman in this humour won?", source: "Richard III, Act 1, Scene 2" },
      { text: "MACBETH: If we should fail? / LADY MACBETH: We fail!", source: "Macbeth, Act 1, Scene 7" },
      { text: "KING LEAR: Who is it that can tell me who I am? / FOOL: Lear's shadow.", source: "King Lear, Act 1, Scene 4" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to dramatic dialogue forms" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Aristotle", work: "Poetics", year: "c. 335 BC" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Vickers, Brian. In Defence of Rhetoric (1988)"
    ]
  },
  {
    id: "syllepsis",
    name: "Syllepsis",
    pronunciation: "si-lep-sis",
    definition: "A word (usually a verb) is applied to two other words in different senses (a type of Zeugma). Peacham distinguishes this from simple zeugma, noting that syllepsis yoketh words together wherein the governing word must be understood in different significations, creating a witty incongruity that delights the hearer.",
    etymology: "Greek: syllepsis (taking together)",
    example: "She went straight home, in a flood of tears and a sedan chair.",
    exampleSource: "The Pickwick Papers, Chapter 35 (Dickens)",
    additionalExamples: [
      { text: "She lowered her standards and her neckline.", source: "Classical Wit" },
      { text: "He took his hat and his leave.", source: "Renaissance Literature" },
      { text: "The farmer sowed his fields and his wild oats.", source: "Classical Proverb" },
      { text: "He held his tongue and his peace.", source: "Elizabethan Usage" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under figures related to Zeugma" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "symbolism",
    name: "Symbolism",
    pronunciation: "sim-buh-liz-uhm",
    definition: "Use of symbols to represent ideas or qualities. Peacham treats symbolic representation under the broader category of allegory and significant imagery, noting that symbols serve to represent invisible and abstract truths through visible tokens, making the matter more memorable and affecting to the hearer.",
    etymology: "Greek: symbolon (token)",
    example: "Yorick's skull representing death.",
    exampleSource: "Hamlet, Act 5, Scene 1",
    additionalExamples: [
      { text: "The crown representing royal authority.", source: "Richard II" },
      { text: "The serpent as symbol of evil and temptation.", source: "Genesis 3 (KJV)" },
      { text: "The rose as symbol of beauty and mortality.", source: "Sonnet 1" },
      { text: "The olive branch as symbol of peace.", source: "Classical Literature" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to allegorical and significative figures" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Fletcher, Angus. Allegory: The Theory of a Symbolic Mode (1964)"
    ]
  },
  {
    id: "symploce",
    name: "Symploce",
    alsoKnownAs: "Combined Repetition",
    pronunciation: "sim-ploh-see",
    definition: "Combination of anaphora and epistrophe: repetition of one word or phrase at the beginning and another at the end of successive clauses. Peacham calls this 'Complexio' and notes it is the knitting together of both figures of repetition, creating a double ornament whereby the beginning and ending are both repeated, producing a most forceful effect.",
    etymology: "Greek: symploke (interweaving)",
    example: "Most true that I must fair Fidessa love, / Most true that fair Fidessa cannot love.",
    exampleSource: "Sonnet 142 (adapted)",
    additionalExamples: [
      { text: "When I was a child, I spake as a child; when I became a man, I put away childish things.", source: "1 Corinthians 13:11 (KJV)" },
      { text: "Much have I travelled in the realms of gold, Much have I seen of lands and peoples.", source: "Classical Rhetoric" },
      { text: "Seeing is not believing, seeing is knowing.", source: "Renaissance Proverb" },
      { text: "In peace there's nothing so becomes a man; In war the god of war is let loose.", source: "Henry V, Act 3, Scene 1" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Called 'Complexio' under figures of repetition" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  {
    id: "synathroesmus",
    name: "Synathroesmus",
    pronunciation: "sin-ath-reez-mus",
    definition: "Piling up of adjectives or descriptive terms to amplify praise or blame. Peacham relates this to Congeries, noting it is a heaping together of words expressing qualities, whereby the orator doth accumulate epithets to make the description more forceful and the matter seem greater to the hearer.",
    etymology: "Greek: synathroismos (collection)",
    example: "A squeezing, wrenching, grasping, scraping, clutching, covetous old sinner!",
    exampleSource: "A Christmas Carol, Stave 1 (Dickens)",
    additionalExamples: [
      { text: "O cunning, cruel, treacherous, damned fiend!", source: "Renaissance Drama" },
      { text: "Base, proud, shallow, beggarly, three-suited knave!", source: "King Lear, Act 2, Scene 2" },
      { text: "Thou clay-brained guts, thou knotty-pated fool!", source: "Henry IV Part 1, Act 2, Scene 4" },
      { text: "A knave, a rascal, an eater of broken meats.", source: "King Lear, Act 2, Scene 2" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to Congeries under figures of amplification" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "synchoresis",
    name: "Synchoresis",
    pronunciation: "sin-koh-ree-sis",
    definition: "The speaker gives the audience or opponent leave to judge him. Peacham places this among figures of permission, noting the orator doth submit the matter to the judgement of his hearers, thereby showing confidence in his cause and winning their goodwill through this apparent humility and trust.",
    etymology: "Greek: synchoresis (concession)",
    example: "Though she be but little, she is fierce.",
    exampleSource: "A Midsummer Night's Dream, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "You be the judge of that.", source: "Classical Rhetoric" },
      { text: "I leave it to your conscience.", source: "Renaissance Oratory" },
      { text: "Let the audience decide.", source: "Classical Drama" },
      { text: "I submit myself to your judgement.", source: "Cicero, Pro Milone" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of permission and concession" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "synecdoche",
    name: "Synecdoche",
    alsoKnownAs: "Part for Whole",
    pronunciation: "si-nek-duh-kee",
    definition: "In Latin called Intellectio, an understanding. A form of speech by which the orator signifieth more or less by a word than its proper signification expresseth, by putting the whole for the part or the part for the whole. Peacham warns it is 'unfit among ignorant hearers' who may mistake its meaning.",
    etymology: "Greek: synekdechesthai (to take up together)",
    example: "Friends, Romans, countrymen, lend me your ears.",
    exampleSource: "Julius Caesar, Act 3, Scene 2",
    additionalExamples: [
      { text: "All hands on deck (hands for sailors).", source: "Nautical Usage" },
      { text: "Give us this day our daily bread (bread for food).", source: "Matthew 6:11 (KJV)" },
      { text: "The crown will find an heir (crown for monarchy).", source: "Renaissance Drama" },
      { text: "Grey hairs should be respected (grey hairs for the elderly).", source: "Classical Rhetoric" },
      { text: "Lend me your ears", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "The eyes of Doctor T.J. Eckleburg", source: "The Great Gatsby (eyes representing God/morality)" },
      { text: "England expects every man to do his duty.", source: "Admiral Horatio Nelson, Battle of Trafalgar (1805)" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "GCSE Higher",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1577", note: "Listed under Tropes of Words" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Figure of Quick Conceite'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Burke, Kenneth. A Grammar of Motives (1945)"
    ],
    faqs: [
      { question: "What is synecdoche?", answer: "Synecdoche (in Latin called Intellectio, meaning 'an understanding') is a figure where a part stands for the whole, or the whole for a part. 'Lend me your ears' (Julius Caesar) uses 'ears' (part of the audience) to mean the audience's full attention. 'All hands on deck' uses 'hands' (part of the sailors) to mean the sailors themselves. The listener understands the full meaning from the abbreviated reference." },
      { question: "What is the difference between synecdoche and metonymy?", answer: "Both substitute one word for another, but by different logic. Synecdoche uses a part to mean the whole (or whole for part): 'England expects every man' uses 'England' to mean the English people. Metonymy substitutes an associated idea or attribute: 'the pen is mightier than the sword' uses 'pen' for writing and 'sword' for military force — not part for whole, but associated concept for concept. The overlap is large, and rhetoricians have debated the boundary for centuries." },
      { question: "What are the two main types of synecdoche?", answer: "The most common type is part for whole: 'hands' for sailors, 'ears' for attention, 'grey hairs' for the elderly. The second is whole for part: 'England' for the English national cricket team, 'the law' for police officers. A third variant uses a species for a genus or vice versa: 'bread' for all food, 'creature' for a person. Peacham catalogued several subtypes in The Garden of Eloquence." },
      { question: "How do you identify synecdoche in a text?", answer: "Ask whether the word used represents something larger or smaller than its literal meaning — is a part being used to mean the whole, or vice versa? 'The eyes of Doctor T.J. Eckleburg' in The Great Gatsby uses eyes (part of a face, part of a billboard image) to represent moral oversight and divine judgment across the whole novel. The key test: can you substitute 'the whole thing' for the part used, and does the meaning expand correctly?" },
      { question: "Why did Peacham warn that synecdoche is unfit among ignorant hearers?", answer: "Peacham noted that synecdoche requires the listener to perform an act of inference — to understand that 'lend me your ears' means attention, not literal ears. Among listeners unfamiliar with the figure, this could cause confusion or even absurd literal interpretations. Today, most common synecdoches are so embedded in everyday speech that this concern rarely applies, but obscure or unusual synecdoches still risk being misread." }
    ]
  },
  {
    id: "synonymia",
    name: "Synonymia",
    pronunciation: "sin-uh-nim-ee-uh",
    definition: "Use of several synonyms together to amplify or explain a given subject or term. Peacham treats this under figures of interpretation, noting it serveth when we express one thing by many words of the same signification, thereby making the matter more plain or more forceful through the accumulation of like terms.",
    etymology: "Greek: synonymia (synonymy)",
    example: "What a rogue and peasant slave am I!",
    exampleSource: "Hamlet, Act 2, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "A liar, a deceiver, a fraud!", source: "Classical Rhetoric" },
      { text: "Love, affection, devotion, passion.", source: "Renaissance Poetry" },
      { text: "Rage, fury, wrath, and indignation.", source: "Milton, Paradise Lost" },
      { text: "Peace, tranquility, quiet, and repose.", source: "Classical Literature" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under figures of interpretation and amplification" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "systrophe",
    name: "Systrophe",
    pronunciation: "sis-troh-fee",
    definition: "The listing of many qualities or descriptions of someone or something, without providing an explicit definition. Peacham relates this to methods of description, noting it is a turning together of many particulars to paint a picture of the subject, leaving the hearer to gather the whole from the accumulated parts.",
    etymology: "Greek: systrophe (turning together)",
    example: "What a piece of work is a man! How noble in reason, how infinite in faculty...",
    exampleSource: "Hamlet, Act 2, Scene 2",
    additionalExamples: [
      { text: "Age cannot wither her, nor custom stale Her infinite variety.", source: "Antony and Cleopatra, Act 2, Scene 2" },
      { text: "She is virtuous, pious, gentle, learned, beautiful.", source: "Renaissance Praise" },
      { text: "He was brave, wise, just, temperate, and merciful.", source: "Classical Eulogy" },
      { text: "This England never did, nor never shall, Lie at the proud foot of a conqueror.", source: "King John, Act 5, Scene 7" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of description and accumulation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  // T
  {
    id: "tapinosis",
    name: "Tapinosis",
    pronunciation: "tap-i-noh-sis",
    definition: "Undignified language that debases a person or thing. Peacham treats this as the opposite of amplification, noting it is a diminishing of the dignity of a high matter by the baseness of a word, employed either to express contempt or to humble that which others esteem too highly.",
    etymology: "Greek: tapeinosis (humiliation)",
    example: "All the world's a stage, and all the men and women merely players.",
    exampleSource: "As You Like It, Act 2, Scene 7 (Shakespeare)",
    additionalExamples: [
      { text: "Calling a lawyer a 'shyster'.", source: "Common Usage" },
      { text: "Thou clay-brained guts, thou knotty-pated fool!", source: "Henry IV Part 1, Act 2, Scene 4" },
      { text: "You scullion! You rampallian!", source: "Henry IV Part 2, Act 2, Scene 1" },
      { text: "Thou lump of foul deformity!", source: "Richard III, Act 1, Scene 2" }
    ],
    category: "Ethos",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of diminution opposite to amplification" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Abbaser'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "tasis",
    name: "Tasis",
    pronunciation: "tay-sis",
    definition: "Sustaining the pronunciation of a word or phrase. Peacham notes this stretching or drawing out of sounds serveth to express strong emotion, whether grief, wonder, or exclamation, making the utterance more passionate and affecting to the ear of the hearer.",
    etymology: "Greek: tasis (stretching)",
    example: "Nevermore.",
    exampleSource: "The Raven, Edgar Allan Poe (1845)",
    additionalExamples: [
      { text: "Nooooooo!", source: "Classical Drama" },
      { text: "Wherefore art thou Roooomeo?", source: "Performance Tradition" },
      { text: "O miseryyyyyyy!", source: "Renaissance Tragedy" },
      { text: "Alaaaaas!", source: "Elizabethan Stage" }
    ],
    category: "Rhetoric",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of pronunciation and delivery" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "tautologia",
    name: "Tautologia",
    alsoKnownAs: "Tautology",
    pronunciation: "taw-toh-loh-jee-uh",
    definition: "Repetition of the same idea in different words; redundancy. Peacham classes this among vices of speech when used carelessly, noting that idle repetition of the same sense wearies the hearer, though deliberate tautology may serve for emphasis or clarification when the orator perceiveth his meaning was not understood.",
    etymology: "Greek: tauto (same) + logos (word)",
    example: "What's done is done.",
    exampleSource: "Macbeth, Act 3, Scene 2 (Shakespeare)",
    additionalExamples: [
      { text: "Free gift.", source: "Common Usage" },
      { text: "Exact same.", source: "Common Usage" },
      { text: "Close proximity.", source: "Common Usage" },
      { text: "End result.", source: "Common Usage" }
    ],
    category: "Grammar",
    difficulty: "Apprentice",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among vices of redundancy" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "thaumasmus",
    name: "Thaumasmus",
    alsoKnownAs: "Exclamation of Wonder",
    pronunciation: "thaw-maz-mus",
    definition: "An exclamation of wonder or amazement. Peacham places this among figures of exclamation, noting it serveth when the speaker expresseth astonishment and marvel at something extraordinary, crying out in wonder to fix the hearer's attention upon the amazing matter.",
    etymology: "Greek: thaumasmos (wonder/amazement)",
    example: "O wonderful, wonderful, and most wonderful wonderful! and yet again wonderful, and after that, out of all whooping!",
    exampleSource: "As You Like It, Act 3, Scene 2",
    additionalExamples: [
      { text: "O brave new world, That has such people in't!", source: "The Tempest, Act 5, Scene 1" },
      { text: "What a piece of work is a man! how noble in reason!", source: "Hamlet, Act 2, Scene 2" },
      { text: "O, she doth teach the torches to burn bright!", source: "Romeo and Juliet, Act 1, Scene 5" },
      { text: "O, wonder! How many goodly creatures are there here!", source: "The Tempest, Act 5, Scene 1" },
      { text: "Incredible!", source: "Common Modern Expression" },
      { text: "That's amazing! Unbelievable!", source: "Common Modern Expression" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of exclamation and wonder" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "threnos",
    name: "Threnos",
    alsoKnownAs: "Lamentation",
    pronunciation: "thren-os",
    definition: "Lamentation for the dead or lost; a funeral song or dirge. Peacham places this among figures of affection, noting it serveth when the speaker bewaileth the dead, lamenting their loss with passionate expressions of grief that move the hearer to tears and sorrow.",
    etymology: "Greek: threnos (dirge/lamentation)",
    example: "Alas, poor Yorick! I knew him, Horatio.",
    exampleSource: "Hamlet, Act 5, Scene 1",
    additionalExamples: [
      { text: "Howl, howl, howl, howl! O, you are men of stones!", source: "King Lear, Act 5, Scene 3" },
      { text: "She should have died hereafter; There would have been a time for such a word.", source: "Macbeth, Act 5, Scene 5" },
      { text: "O my son Absalom, my son, my son Absalom! would God I had died for thee!", source: "2 Samuel 18:33 (KJV)" },
      { text: "Weep no more, my lady, weep no more.", source: "Traditional Ballad" },
      { text: "Do not stand at my grave and weep; I am not there, I do not sleep.", source: "Mary Elizabeth Frye (1932)" },
      { text: "In the arms of an angel, fly away from here.", source: "Sarah McLachlan, Angel (1997)" }
    ],
    category: "Pathos",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of lamentation" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "tmesis",
    name: "Tmesis",
    alsoKnownAs: "Word Splitting",
    pronunciation: "tuh-mee-sis",
    definition: "Interjecting a word or phrase between parts of a compound word. Peacham treats this as a figure of separation, noting the cutting asunder of a word to insert another serveth for emphasis or metrical necessity, though in excess it may obscure the sense and should be used with discretion.",
    etymology: "Greek: tmesis (cutting)",
    example: "Un-freaking-believable.",
    exampleSource: "Modern Colloquialism (Ancient Concept)",
    additionalExamples: [
      { text: "Abso-bloody-lutely.", source: "Modern Colloquialism" },
      { text: "Fan-freaking-tastic.", source: "Modern Colloquialism" },
      { text: "What-so-ever (for whatever).", source: "Archaic Usage" },
      { text: "Where-so-ever thou goest.", source: "Ruth 1:16 (KJV)" }
    ],
    category: "Grammar",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under figures of separation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "topographia",
    name: "Topographia",
    pronunciation: "top-uh-graf-ee-uh",
    definition: "Description of a place. Peacham esteems this figure among those that bring matters vividly before the eyes, noting it serveth to set forth a place with such particularity that the hearer seemeth to behold it present, stirring the imagination and making the discourse more delightful and memorable.",
    etymology: "Greek: topos (place) + graphein (to write)",
    example: "All the world's a stage, And all the men and women merely players; They have their exits and their entrances, And one man in his time plays many parts, His acts being seven ages. At first, the infant... Then the whining school-boy... And then the justice, In fair round belly with good capon lined... The sixth age shifts into the lean and slippered pantaloon... Last scene of all, that ends this strange eventful history, Is second childishness and mere oblivion.",
    exampleSource: "As You Like It, Act 2, Scene 7 (Jacques' speech describing the world as a stage and life's stages)",
    additionalExamples: [
      { text: "This royal throne of kings, this sceptred isle, This earth of majesty, this seat of Mars.", source: "Richard II, Act 2, Scene 1" },
      { text: "And the Lord God planted a garden eastward in Eden; and there he put the man whom he had formed.", source: "Genesis 2:8 (KJV)" },
      { text: "High on a throne of royal state, which far Outshone the wealth of Ormus and of Ind.", source: "Milton, Paradise Lost, Book II" },
      { text: "A blasted heath. Enter three witches.", source: "Macbeth, Act 1, Scene 3" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed among figures of vivid description" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'Counterfait Place'" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)"
    ]
  },
  {
    id: "traductio",
    name: "Traductio",
    pronunciation: "truh-duk-she-oh",
    definition: "Repeating the same word in different grammatical forms (Transplacement). Peacham notes this figure of repetition with variation serveth to play upon a word by turning it into several forms, delighting the ear through the change while reinforcing the meaning through the repetition of the root.",
    etymology: "Latin: traducere (to transfer)",
    example: "Judge not, that ye be not judged.",
    exampleSource: "Matthew 7:1 (KJV)",
    additionalExamples: [
      { text: "With eager feeding food doth choke the feeder.", source: "Richard II, Act 2, Scene 1" },
      { text: "Love is not love Which alters when it alteration finds.", source: "Sonnet 116" },
      { text: "The fool doth think he is wise, but the wise man knows himself to be a fool.", source: "As You Like It, Act 5, Scene 1" },
      { text: "But love is blind, and lovers cannot see.", source: "The Merchant of Venice, Act 2, Scene 6" }
    ],
    category: "Rhetoric",
    difficulty: "Master",
    examLevel: "Advanced",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Listed under figures of repetition with variation" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Tranlacer'" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  },
  {
    id: "tricolon",
    name: "Tricolon",
    alsoKnownAs: "Rule of Three",
    pronunciation: "try-koh-lon",
    definition: "Three parallel elements of the same length occurring together in a series. Peacham relates this to the broader principle of parallelism, noting that the grouping of members in threes hath a natural completeness pleasing to the ear, and is much used by orators to give weight and memorability to their pronouncements.",
    etymology: "Greek: tri (three) + kolon (member)",
    example: "Veni, vidi, vici. (I came, I saw, I conquered)",
    exampleSource: "Julius Caesar (Historical)",
    additionalExamples: [
      { text: "Life, liberty, and the pursuit of happiness.", source: "Declaration of Independence" },
      { text: "Government of the people, by the people, for the people.", source: "Lincoln, Gettysburg Address" },
      { text: "Father, Son, and Holy Ghost.", source: "Matthew 28:19 (KJV)" },
      { text: "Friends, Romans, countrymen, lend me your ears.", source: "Julius Caesar, Act 3, Scene 2" },
      { text: "Tell me and I forget. Teach me and I remember. Involve me and I learn.", source: "Benjamin Franklin" },
      { text: "Never in the field of human conflict was so much owed by so many to so few.", source: "Winston Churchill, 1940" },
      { text: "Every day, in every way, I am getting better and better.", source: "Émile Coué, Self Mastery Through Conscious Autosuggestion (1922)" }
    ],
    category: "Rhetoric",
    difficulty: "Scholar",
    examLevel: "GCSE Core",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "Related to figures of parallelism and isocolon" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589" },
      { author: "Aristotle", work: "Rhetoric", year: "c. 350 BC" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Corbett, Edward P.J. Classical Rhetoric for the Modern Student (4th ed., 1999)"
    ]
  },
  // Z
  {
    id: "zeugma",
    name: "Zeugma",
    alsoKnownAs: "Grammatical Yoking",
    pronunciation: "zoog-muh",
    definition: "Use of a single word to apply to two parts of a sentence in different senses, often creating an incongruous or witty effect. Peacham treats this as a principal figure of grammar, noting the yoking together of diverse words under one governing term serveth for brevity and wit, though the disproportion may produce either elegant surprise or ludicrous incongruity depending on the orator's intention.",
    etymology: "Greek: zeugnynai (to yoke together)",
    example: "He lost his coat and his temper.",
    exampleSource: "Classical Wit",
    additionalExamples: [
      { text: "She lowered her standards and her neckline.", source: "Renaissance Literature" },
      { text: "He took his hat and his leave.", source: "Elizabethan Usage" },
      { text: "The farmer sowed his fields and his wild oats.", source: "Classical Proverb" },
      { text: "You held your breath and the door for me.", source: "Alanis Morissette, Head Over Feet" }
    ],
    category: "Grammar",
    difficulty: "Master",
    examLevel: "A-Level",
    primarySources: [
      { author: "Henry Peacham", work: "The Garden of Eloquence", year: "1593", note: "A principal figure under grammatical schemes" },
      { author: "George Puttenham", work: "The Arte of English Poesie", year: "1589", note: "Called 'the Single Supply'" },
      { author: "Richard Sherry", work: "A Treatise of Schemes and Tropes", year: "1550" },
      { author: "Quintilian", work: "Institutio Oratoria", year: "c. 95 AD" }
    ],
    modernReferences: [
      "Lanham, Richard. A Handlist of Rhetorical Terms (2nd ed., 1991)",
      "Sister Miriam Joseph. Shakespeare's Use of the Arts of Language (1947)"
    ]
  }
];

export const categories = ["All", "Rhetoric", "Grammar", "Logos", "Pathos", "Ethos"];


// Helper function to build a map of figure IDs to names
export function getFigureNameMap(): Map<string, string> {
  const map = new Map<string, string>();
  for (const figure of figures) {
    map.set(figure.id, figure.name);
  }
  return map;
}

// Get figure name by ID
export function getFigureName(id: string): string | undefined {
  return figures.find(f => f.id === id)?.name;
}

