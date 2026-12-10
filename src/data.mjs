// Bookbox data: items, shelves (bottom drawer), readers (one box per code), UI strings, stickers.
// Build: node data.mjs ../site/data.js
// Recovered 10 Dec 2026 from the live data.js (the original data.mjs was lost with an old chat workspace).
import fs from "fs";

export const endpoint = "https://script.google.com/macros/s/AKfycbyTjU6mqjQgmbXuybFKKpqiUmyGSFxc3brtFM9iV5KTJMURVU-eeihOMw1b1CykWj0mzg/exec";

export const items = {
 "lookback": {
  "title": "Look Back",
  "author": "Kiyotaka Oshiyama",
  "fmt": {
   "en": "Anime film",
   "ro": "Film anime"
  },
  "time": "58 min",
  "bg": "#7A5C9E",
  "fg": "#F3E6D0",
  "video": true,
  "embed": "https://www.youtube-nocookie.com/embed/X2aE3DtSO98?autoplay=1&rel=0&cc_load_policy=1",
  "actText": {
   "en": "Watch the trailer",
   "ro": "Vezi trailerul"
  },
  "blurb": {
   "en": "Two girls who draw manga in a small town: one popular, one who never leaves her room. Based on Tatsuki Fujimoto’s one-shot. Japanese with English subtitles; the full film streams on Prime Video.",
   "ro": "Două fete care desenează manga într-un oraș mic. După one-shot-ul lui Tatsuki Fujimoto."
  },
  "why": {
   "en": "A film about why we keep making things.",
   "ro": "Un film despre de ce continuăm să creăm."
  }
 },
 "coue": {
  "title": "Self Mastery Through Conscious Autosuggestion",
  "author": "Émile Coué",
  "fmt": {
   "en": "Book chapter",
   "ro": "Capitol de carte"
  },
  "time": "15 min",
  "bg": "#2D4FA0",
  "fg": "#F3E6D0",
  "shape": "c",
  "text": "coue",
  "srcName": "Project Gutenberg",
  "blurb": {
   "en": "The opening chapters of the 1922 classic on suggestion: why imagination beats willpower, and how to talk to the unconscious.",
   "ro": "Primele capitole din clasicul din 1922 despre sugestie: de ce imaginația învinge voința și cum vorbești cu inconștientul."
  },
  "why": {
   "en": "Where modern hypnosis scripts come from.",
   "ro": "De aici vin scripturile moderne de hipnoză."
  }
 },
 "peppercarrot": {
  "title": "Pepper&​Carrot",
  "author": "David Revoy",
  "fmt": {
   "en": "Webcomic",
   "ro": "Bandă desenată"
  },
  "time": "Ep. 1–39",
  "bg": "#D9B45F",
  "fg": "#171615",
  "shape": "c",
  "text": "peppercarrot",
  "srcFull": "CC BY 4.0 · Pepper&Carrot by David Revoy",
  "blurb": {
   "en": "A young witch and her cat in a world of potions and rival magic schools. All 39 episodes, painted page by page, readable right here.",
   "ro": "O tânără vrăjitoare și pisica ei, într-o lume de poțiuni și școli de magie rivale. Toate cele 39 de episoade, de citit chiar aici."
  },
  "why": {
   "en": "Free to read and share, by the artist’s choice.",
   "ro": "Gratuită de citit și de împărțit, prin alegerea artistului."
  }
 },
 "yourthrone": {
  "title": "Your Throne",
  "author": "SAM",
  "fmt": {
   "en": "Manhwa",
   "ro": "Manhwa"
  },
  "time": "Ep. 1",
  "bg": "#F5C2B8",
  "fg": "#171615",
  "shape": "c",
  "url": "https://www.webtoons.com/en/fantasy/your-throne/ep-1-the-two-ladies-of-rumor-1/viewer?title_no=2009&episode_no=1",
  "act": "readOn",
  "ext": "WEBTOON",
  "blurb": {
   "en": "Lady Medea has lost her place beside the crown prince, and will do whatever it takes to get it back. A palace rivalry full of schemes and slow-burn romance.",
   "ro": "Lady Medea și-a pierdut locul lângă prințul moștenitor și e hotărâtă să și-l ia înapoi. Intrigi de palat și o poveste de dragoste lentă."
  },
  "why": {
   "en": "Romance where every glance is also a political move.",
   "ro": "Dragoste în care fiecare privire e și o mutare politică."
  }
 },
 "orv": {
  "title": "Omniscient Reader",
  "author": "singNsong, UMI & Sleepy-C",
  "fmt": {
   "en": "Manhwa",
   "ro": "Manhwa"
  },
  "time": "Prologue",
  "bg": "#C8302B",
  "fg": "#F3E6D0",
  "shape": "s",
  "url": "https://www.webtoons.com/en/action/omniscient-reader/episode-0-prologue/viewer?title_no=2154&episode_no=1",
  "act": "readOn",
  "ext": "WEBTOON",
  "blurb": {
   "en": "An office worker is the only reader of an obscure web novel. When the novel becomes reality, he is the only person who knows how the world ends.",
   "ro": "Un angajat obișnuit e singurul cititor al unui roman online. Când romanul devine realitate, doar el știe cum se termină lumea."
  },
  "why": {
   "en": "A story about being the one who read to the end.",
   "ro": "O poveste despre cel care a citit până la capăt."
  }
 },
 "canterville": {
  "title": "The Canterville Ghost",
  "author": "Oscar Wilde",
  "fmt": {
   "en": "Novella",
   "ro": "Nuvelă"
  },
  "time": "50 min",
  "bg": "#2D4FA0",
  "fg": "#F3E6D0",
  "shape": "a",
  "text": "canterville",
  "blurb": {
   "en": "An American family buys an English castle, ghost included, and refuses to be frightened by it.",
   "ro": "O familie americană cumpără un castel englezesc, cu fantomă cu tot, și refuză să se sperie de ea."
  },
  "why": {
   "en": "A haunted house told as a comedy.",
   "ro": "O casă bântuită, spusă ca o comedie."
  }
 },
 "crystal": {
  "title": "The Crystal Egg",
  "author": "H. G. Wells",
  "fmt": {
   "en": "Short story",
   "ro": "Povestire"
  },
  "time": "30 min",
  "bg": "#F5C2B8",
  "fg": "#171615",
  "shape": "c",
  "text": "crystal",
  "blurb": {
   "en": "A shopkeeper finds that a crystal in his window shows him live views of another world.",
   "ro": "Un negustor descoperă că un cristal din vitrina lui îi arată, în direct, o altă lume."
  },
  "why": {
   "en": "A screen into another world, written in 1897.",
   "ro": "Un ecran spre altă lume, scris în 1897."
  }
 },
 "accelerator": {
  "title": "The New Accelerator",
  "author": "H. G. Wells",
  "fmt": {
   "en": "Short story",
   "ro": "Povestire"
  },
  "time": "25 min",
  "bg": "#D9B45F",
  "fg": "#171615",
  "shape": "q",
  "text": "accelerator",
  "blurb": {
   "en": "A drug makes two men live a thousand times faster than everyone around them.",
   "ro": "Un medicament îi face pe doi bărbați să trăiască de o mie de ori mai repede decât restul lumii."
  },
  "why": {
   "en": "Sci-fi about how we experience time.",
   "ro": "SF despre felul în care trăim timpul."
  }
 },
 "machines": {
  "title": "The Book of the Machines",
  "author": "Samuel Butler",
  "fmt": {
   "en": "Book chapter",
   "ro": "Capitol de carte"
  },
  "time": "45 min",
  "bg": "#7E9C7A",
  "fg": "#171615",
  "shape": "s",
  "text": "machines",
  "blurb": {
   "en": "Three chapters from Erewhon (1872) arguing that machines might one day evolve consciousness.",
   "ro": "Trei capitole din Erewhon (1872) care susțin că mașinile ar putea, într-o zi, să devină conștiente."
  },
  "why": {
   "en": "The AI debate, 150 years early.",
   "ro": "Dezbaterea despre AI, cu 150 de ani mai devreme."
  }
 },
 "moxon": {
  "title": "Moxon’s Master",
  "author": "Ambrose Bierce",
  "fmt": {
   "en": "Short story",
   "ro": "Povestire"
  },
  "time": "15 min",
  "bg": "#333331",
  "fg": "#F3E6D0",
  "shape": "h",
  "text": "moxon",
  "blurb": {
   "en": "An inventor insists his chess-playing automaton can think. Then he beats it at chess.",
   "ro": "Un inventator susține că automatul lui care joacă șah poate gândi. Apoi îl învinge la șah."
  },
  "why": {
   "en": "Can a machine think? Asked in 1899.",
   "ro": "Poate gândi o mașină? Întrebare pusă în 1899."
  }
 },
 "star": {
  "title": "The Star",
  "author": "H. G. Wells",
  "fmt": {
   "en": "Short story",
   "ro": "Povestire"
  },
  "time": "20 min",
  "bg": "#BFE1DB",
  "fg": "#171615",
  "shape": "c",
  "text": "star",
  "blurb": {
   "en": "A wandering star heads for the solar system, and the whole planet watches it come.",
   "ro": "O stea rătăcitoare se îndreaptă spre sistemul solar, iar toată planeta o privește cum se apropie."
  },
  "why": {
   "en": "Classic sci-fi in twenty minutes.",
   "ro": "SF clasic în douăzeci de minute."
  }
 },
 "sullivan": {
  "title": "The Autobiography of an Idea",
  "author": "Louis H. Sullivan",
  "fmt": {
   "en": "Book chapter",
   "ro": "Capitol de carte"
  },
  "time": "25 min",
  "bg": "#E85A2A",
  "fg": "#171615",
  "shape": "l",
  "text": "sullivan",
  "blurb": {
   "en": "Chapter XIII, in which the architect sets out the rule he became known for: form follows function.",
   "ro": "Capitolul XIII, în care arhitectul își formulează regula pentru care a devenit cunoscut: forma urmează funcția."
  },
  "why": {
   "en": "Where “form follows function” comes from.",
   "ro": "De unde vine „forma urmează funcția”."
  }
 },
 "barnum": {
  "title": "The Art of Money Getting",
  "author": "P. T. Barnum",
  "fmt": {
   "en": "Essay",
   "ro": "Eseu"
  },
  "time": "45 min",
  "bg": "#CDBB98",
  "fg": "#171615",
  "shape": "s",
  "text": "barnum",
  "blurb": {
   "en": "The great showman’s twenty rules for building a business, from picking the right vocation to advertising.",
   "ro": "Cele douăzeci de reguli ale marelui showman pentru a construi o afacere, de la alegerea meseriei la reclamă."
  },
  "why": {
   "en": "Startup advice from 1880, still mostly right.",
   "ro": "Sfaturi de startup din 1880, încă în mare parte valabile."
  }
 },
 "rur": {
  "title": "R.U.R.",
  "author": "Karel Čapek",
  "fmt": {
   "en": "Play · Act I",
   "ro": "Piesă · Actul I"
  },
  "time": "30 min",
  "bg": "#F3E6D0",
  "fg": "#171615",
  "shape": "q",
  "text": "rur",
  "blurb": {
   "en": "The 1920 play that gave the world the word “robot”: a factory that mass-produces artificial workers.",
   "ro": "Piesa din 1920 care a dat lumii cuvântul „robot”: o fabrică ce produce în masă muncitori artificiali."
  },
  "why": {
   "en": "Where robots begin.",
   "ro": "Locul unde încep roboții."
  }
 },
 "marie": {
  "title": "The Mystery of Marie Rogêt",
  "author": "Edgar Allan Poe",
  "fmt": {
   "en": "Short story",
   "ro": "Povestire"
  },
  "time": "1 h 25 min",
  "bg": "#333331",
  "fg": "#F3E6D0",
  "shape": "s",
  "text": "marie",
  "blurb": {
   "en": "Poe’s detective re-examines a real 1841 New York murder, moved to Paris, by reading the newspapers.",
   "ro": "Detectivul lui Poe reanalizează o crimă reală din New York, din 1841, mutată la Paris, citind ziarele."
  },
  "why": {
   "en": "True crime before true crime.",
   "ro": "True crime înainte să existe true crime."
  }
 },
 "james": {
  "title": "What Pragmatism Means",
  "author": "William James",
  "fmt": {
   "en": "Lecture",
   "ro": "Prelegere"
  },
  "time": "30 min",
  "bg": "#BFE1DB",
  "fg": "#171615",
  "shape": "h",
  "text": "james",
  "blurb": {
   "en": "The psychologist-philosopher settles a camping argument about a squirrel and builds a philosophy from it.",
   "ro": "Psihologul-filosof rezolvă o ceartă din tabără despre o veveriță și construiește din ea o filosofie."
  },
  "why": {
   "en": "Philosophy that starts with a squirrel.",
   "ro": "Filosofie care începe cu o veveriță."
  }
 },
 "nightingale": {
  "title": "The Nightingale and the Rose",
  "author": "Oscar Wilde",
  "fmt": {
   "en": "Fairy tale",
   "ro": "Basm"
  },
  "time": "10 min",
  "bg": "#2D4FA0",
  "fg": "#F3E6D0",
  "shape": "a",
  "text": "nightingale",
  "blurb": {
   "en": "A student needs a red rose for the girl he loves, and a nightingale decides to make him one.",
   "ro": "Un student are nevoie de un trandafir roșu pentru fata pe care o iubește, iar o privighetoare hotărăște să-i facă unul."
  },
  "why": {
   "en": "Romance and fantasy in ten minutes.",
   "ro": "Romantism și fantasy în zece minute."
  }
 },
 "mrwh": {
  "title": "The Portrait of Mr. W. H.",
  "author": "Oscar Wilde",
  "fmt": {
   "en": "Short story",
   "ro": "Povestire"
  },
  "time": "50 min",
  "bg": "#F3E6D0",
  "fg": "#171615",
  "shape": "c",
  "text": "mrwh",
  "blurb": {
   "en": "A painted portrait is offered as proof of who Shakespeare’s sonnets were written for. Is it a forgery?",
   "ro": "Un portret pictat e oferit drept dovadă pentru cui i-au fost scrise sonetele lui Shakespeare. E un fals?"
  },
  "why": {
   "en": "Art, forgery and how we decide what is true.",
   "ro": "Artă, fals și cum hotărâm ce e adevărat."
  }
 },
 "lilliput": {
  "title": "Gulliver in Lilliput",
  "author": "Jonathan Swift",
  "fmt": {
   "en": "Book chapter",
   "ro": "Capitol de carte"
  },
  "time": "15 min",
  "bg": "#CDBB98",
  "fg": "#171615",
  "shape": "c",
  "text": "lilliput",
  "blurb": {
   "en": "Chapter VI of Gulliver’s Travels: the laws, schools and customs of a tiny people, described like a field report.",
   "ro": "Capitolul VI din Călătoriile lui Gulliver: legile, școlile și obiceiurile unui popor minuscul, descrise ca un raport de teren."
  },
  "why": {
   "en": "Anthropology as satire, 230 years before the Nacirema.",
   "ro": "Antropologie ca satiră, cu 230 de ani înaintea Nacirema."
  }
 },
 "civil": {
  "title": "On the Duty of Civil Disobedience",
  "author": "Henry David Thoreau",
  "fmt": {
   "en": "Essay",
   "ro": "Eseu"
  },
  "time": "40 min",
  "bg": "#F3E6D0",
  "fg": "#171615",
  "shape": "a",
  "text": "civil",
  "blurb": {
   "en": "After a night in jail for refusing to pay a tax, Thoreau asks when a citizen should disobey the state.",
   "ro": "După o noapte la închisoare pentru că a refuzat să plătească o taxă, Thoreau se întreabă când trebuie un cetățean să nu asculte de stat."
  },
  "why": {
   "en": "The essay Gandhi and King both read.",
   "ro": "Eseul citit și de Gandhi, și de King."
  }
 },
 "frankenstein": {
  "title": "Frankenstein",
  "author": "Mary Shelley",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "5 h 25 min",
  "bg": "#F3E6D0",
  "fg": "#171615",
  "shape": "a",
  "text": "frankenstein",
  "blurb": {
   "en": "A young scientist builds a living creature, then abandons it. The 1831 text, told through letters from an Arctic expedition.",
   "ro": "Un tânăr om de știință creează o ființă vie, apoi o abandonează. Textul din 1831, spus prin scrisorile unei expediții în Arctica."
  },
  "why": {
   "en": "An extra this week: the first science-fiction novel, wrapped for you.",
   "ro": "Un bonus săptămâna asta: primul roman SF, împachetat pentru tine."
  }
 },
 "walking": {
  "title": "Walking",
  "author": "Henry David Thoreau",
  "fmt": {
   "en": "Essay",
   "ro": "Eseu"
  },
  "time": "55 min",
  "text": "walking",
  "blurb": {
   "en": "Thoreau’s case for walking without a destination, and for keeping some wildness in your life.",
   "ro": "Pledoaria lui Thoreau pentru mersul pe jos fără destinație și pentru a păstra puțină sălbăticie în viață."
  },
  "why": {
   "en": "Outside your shelf: an essay to read slowly.",
   "ro": "Din afara raftului tău: un eseu de citit încet."
  }
 },
 "muir": {
  "title": "My First Summer in the Sierra",
  "author": "John Muir",
  "fmt": {
   "en": "Nature writing",
   "ro": "Natură"
  },
  "time": "35 min",
  "text": "muir",
  "blurb": {
   "en": "Chapter V: the naturalist reaches Yosemite in 1869 and writes down everything he sees.",
   "ro": "Capitolul V: naturalistul ajunge în Yosemite în 1869 și notează tot ce vede."
  },
  "why": {
   "en": "Outside your shelf: a notebook from the mountains.",
   "ro": "Din afara raftului tău: un jurnal din munți."
  }
 },
 "taramea": {
  "title": "Țara mea",
  "author": "Maria, Regina României",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "3 h 20 min",
  "bg": "#2D4FA0",
  "fg": "#F3E6D0",
  "text": "taramea",
  "lang": "ro",
  "blurb": {
   "en": "Queen Marie describes the Romania she loved: plains, dusty roads, villages, churches, monasteries and people. Translated into Romanian by Nicolae Iorga, 1919.",
   "ro": "Regina Maria descrie România pe care a iubit-o: câmpii, drumuri prăfuite, sate, biserici, mănăstiri și oameni. Tradusă în română de Nicolae Iorga, 1919."
  },
  "why": {
   "en": "Outside your shelf: Romania seen through a queen’s eyes.",
   "ro": "Din afara raftului tău: România văzută prin ochii unei regine."
  }
 },
 "vlahuta": {
  "title": "România pitorească",
  "author": "Alexandru Vlahuță",
  "fmt": {
   "en": "Travel book",
   "ro": "Carte de călătorie"
  },
  "time": "3 h",
  "ws": "România pitorească",
  "lang": "ro",
  "blurb": {
   "en": "A 1901 journey across Romania, from the Iron Gates down the Danube to the sea and up into the mountains.",
   "ro": "O călătorie prin România din 1901: de la Porțile de Fier, pe Dunăre până la mare, apoi în munți."
  },
  "why": {
   "en": "Outside your shelf: a country seen slowly.",
   "ro": "Din afara raftului tău: o țară văzută pe îndelete. Citește câte un capitol."
  }
 },
 "sacks": {
  "title": "The Man Who Mistook His Wife for a Hat",
  "author": "Oliver Sacks",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "7 h",
  "bg": "#2D4FA0",
  "fg": "#F3E6D0",
  "shape": "c",
  "blurb": {
   "en": "A neurologist’s case stories about patients with unusual conditions of perception and memory, told as stories about identity.",
   "ro": "Povești clinice ale unui neurolog despre pacienți cu tulburări neobișnuite de percepție și memorie, spuse ca povești despre identitate."
  },
  "why": {
   "en": "Psychology as stories, not studies.",
   "ro": "Psihologie spusă ca povești, nu ca studii."
  }
 },
 "capote": {
  "title": "In Cold Blood",
  "author": "Truman Capote",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "9 h",
  "bg": "#333331",
  "fg": "#F3E6D0",
  "shape": "s",
  "blurb": {
   "en": "A reconstruction of a 1959 murder in rural Kansas and the two men who committed it, often called the first non-fiction novel.",
   "ro": "Reconstituirea unei crime din 1959, dintr-un sat din Kansas, și a celor doi bărbați care au comis-o. Adesea numit primul roman non-ficțiune."
  },
  "why": {
   "en": "True crime that reads like literature.",
   "ro": "True crime care se citește ca literatura."
  }
 },
 "nagel": {
  "title": "What Is It Like to Be a Bat?",
  "author": "Thomas Nagel",
  "fmt": {
   "en": "Essay",
   "ro": "Eseu"
  },
  "time": "40 min",
  "bg": "#BFE1DB",
  "fg": "#171615",
  "shape": "h",
  "blurb": {
   "en": "A 1974 essay asking whether we can ever know what another creature’s experience is like from the inside.",
   "ro": "Un eseu din 1974 care se întreabă dacă putem ști vreodată cum arată experiența altei ființe, din interior."
  },
  "why": {
   "en": "Forty minutes that will follow you around all week.",
   "ro": "Patruzeci de minute care te vor urmări toată săptămâna."
  }
 },
 "octopus": {
  "title": "The Soul of an Octopus",
  "author": "Sy Montgomery",
  "fmt": {
   "en": "Nature writing",
   "ro": "Natură"
  },
  "time": "7 h",
  "blurb": {
   "en": "A naturalist spends months with octopuses at an aquarium and asks what kind of mind they have.",
   "ro": "O naturalistă petrece luni întregi cu caracatițe într-un acvariu și se întreabă ce fel de minte au."
  },
  "why": {
   "en": "Outside your shelf: a mind with no bones.",
   "ro": "Din afara raftului tău: o minte fără oase."
  }
 },
 "tis": {
  "film": true,
  "title": "Three Identical Strangers",
  "by": "Tim Wardle",
  "year": "2018",
  "genre": {
   "en": "Documentary",
   "ro": "Documentar"
  },
  "runtime": "1 h 36 min",
  "blurb": {
   "en": "Three brothers discover at 19 that they are identical triplets separated at birth, then uncover the study behind it.",
   "ro": "Trei frați descoperă la 19 ani că sunt tripleți identici despărțiți la naștere, apoi dau de studiul din spatele poveștii."
  },
  "why": {
   "en": "Nature versus nurture, with real people.",
   "ro": "Natură versus educație, cu oameni reali."
  }
 },
 "jamesq": {
  "quote": true,
  "text": {
   "en": "The art of being wise is the art of knowing what to overlook.",
   "ro": "Arta de a fi înțelept este arta de a ști ce să treci cu vederea."
  },
  "who": "William James",
  "src": "The Principles of Psychology",
  "year": "1890",
  "title": {
   "en": "Knowing what to overlook",
   "ro": "Să știi ce să treci cu vederea"
  },
  "blurb": {
   "en": "From The Principles of Psychology, in the chapter on reasoning: attention as choosing what to leave out.",
   "ro": "Din The Principles of Psychology, capitolul despre raționament: atenția ca alegere a ceea ce lași deoparte."
  },
  "why": {
   "en": "The idea behind this whole paper, in one line.",
   "ro": "Ideea din spatele acestui ziar, într-un singur rând."
  }
 },
 "kidder": {
  "title": "The Soul of a New Machine",
  "author": "Tracy Kidder",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "9 h",
  "bg": "#7E9C7A",
  "fg": "#171615",
  "shape": "q",
  "blurb": {
   "en": "A team of engineers at Data General races to build a new computer. It won the Pulitzer Prize for non-fiction.",
   "ro": "O echipă de ingineri de la Data General se întrece cu timpul ca să construiască un computer nou. A câștigat Premiul Pulitzer pentru non-ficțiune."
  },
  "why": {
   "en": "What building something hard feels like from the inside.",
   "ro": "Cum se simte, din interior, să construiești ceva greu."
  }
 },
 "norman": {
  "title": "The Design of Everyday Things",
  "author": "Don Norman",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "9 h",
  "bg": "#E85A2A",
  "fg": "#171615",
  "shape": "a",
  "blurb": {
   "en": "Why doors, stoves and switches confuse people, and how design can stop blaming the user.",
   "ro": "De ce ne încurcă ușile, aragazele și întrerupătoarele, și cum poate designul să nu mai dea vina pe utilizator."
  },
  "why": {
   "en": "You won’t see a door handle the same way again.",
   "ro": "Nu vei mai privi o clanță la fel."
  }
 },
 "sutton": {
  "title": "The Bitter Lesson",
  "author": "Rich Sutton",
  "fmt": {
   "en": "Essay",
   "ro": "Eseu"
  },
  "time": "5 min",
  "bg": "#CDBB98",
  "fg": "#171615",
  "shape": "l",
  "url": "http://www.incompleteideas.net/IncIdeas/BitterLesson.html",
  "act": "read",
  "blurb": {
   "en": "A short 2019 essay arguing that general methods that scale with computing power beat hand-built knowledge in AI.",
   "ro": "Un eseu scurt din 2019: în AI, metodele generale care cresc odată cu puterea de calcul bat cunoașterea construită de mână."
  },
  "why": {
   "en": "Five minutes that explain the last decade of AI.",
   "ro": "Cinci minute care explică ultimul deceniu de AI."
  }
 },
 "lifecycle": {
  "title": "The Lifecycle of Software Objects",
  "author": "Ted Chiang",
  "fmt": {
   "en": "Novella",
   "ro": "Nuvelă"
  },
  "time": "3 h",
  "blurb": {
   "en": "A novella about digital pets that grow up over many years, and the people who keep raising them.",
   "ro": "O nuvelă despre animale de companie digitale care cresc de-a lungul anilor și despre oamenii care continuă să le crească."
  },
  "why": {
   "en": "Outside your shelf: AI as something you raise, not build.",
   "ro": "Din afara raftului tău: AI ca ceva ce crești, nu ce construiești."
  }
 },
 "alphago": {
  "film": true,
  "title": "AlphaGo",
  "by": "Greg Kohs",
  "year": "2017",
  "genre": {
   "en": "Documentary",
   "ro": "Documentar"
  },
  "runtime": "1 h 30 min",
  "url": "https://www.youtube.com/watch?v=WXuK6gekU1Y",
  "act": "watch",
  "video": true,
  "embed": "https://www.youtube-nocookie.com/embed/WXuK6gekU1Y?autoplay=1&rel=0",
  "blurb": {
   "en": "DeepMind’s Go program plays the champion Lee Sedol in Seoul in 2016. Free to watch on YouTube.",
   "ro": "Programul de Go al DeepMind joacă împotriva campionului Lee Sedol, la Seul, în 2016. Gratuit pe YouTube."
  },
  "why": {
   "en": "The match where a machine played a move no human would.",
   "ro": "Meciul în care o mașină a făcut o mutare pe care niciun om n-ar fi făcut-o."
  }
 },
 "kay": {
  "quote": true,
  "text": {
   "en": "The best way to predict the future is to invent it.",
   "ro": "Cel mai bun mod de a prezice viitorul este să-l inventezi."
  },
  "who": "Alan Kay",
  "src": "Xerox PARC",
  "year": "1971",
  "title": {
   "en": "Invent it",
   "ro": "Inventează-l"
  },
  "blurb": {
   "en": "Said by the computer scientist Alan Kay at Xerox PARC in 1971.",
   "ro": "Spus de informaticianul Alan Kay la Xerox PARC, în 1971."
  },
  "why": {
   "en": "For the builders.",
   "ro": "Pentru cei care construiesc."
  }
 },
 "piranesi": {
  "title": "Piranesi",
  "author": "Susanna Clarke",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "6 h",
  "bg": "#2D4FA0",
  "fg": "#F3E6D0",
  "shape": "a",
  "blurb": {
   "en": "A man lives in an endless house of halls, statues and tides, and slowly works out who he is.",
   "ro": "Un bărbat trăiește într-o casă fără sfârșit, plină de săli, statui și maree, și află încet cine este."
  },
  "why": {
   "en": "A world you’ll want to map.",
   "ro": "O lume pe care vei vrea s-o desenezi pe hartă."
  }
 },
 "zevin": {
  "title": "Tomorrow, and Tomorrow, and Tomorrow",
  "author": "Gabrielle Zevin",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "11 h",
  "bg": "#F5C2B8",
  "fg": "#171615",
  "shape": "c",
  "blurb": {
   "en": "Two friends make video games together across thirty years.",
   "ro": "Doi prieteni fac jocuri video împreună, de-a lungul a treizeci de ani."
  },
  "why": {
   "en": "Games and love, without the clichés.",
   "ro": "Jocuri și iubire, fără clișee."
  }
 },
 "chiang": {
  "title": "Story of Your Life",
  "author": "Ted Chiang",
  "fmt": {
   "en": "Novella",
   "ro": "Nuvelă"
  },
  "time": "1 h 30 min",
  "bg": "#D9B45F",
  "fg": "#171615",
  "shape": "q",
  "blurb": {
   "en": "A linguist learns an alien language that changes how she experiences time. The film Arrival is based on it.",
   "ro": "O lingvistă învață o limbă extraterestră care îi schimbă felul în care trăiește timpul. Filmul Arrival e făcut după ea."
  },
  "why": {
   "en": "Read it before you watch Arrival.",
   "ro": "Citește-o înainte să vezi Arrival."
  }
 },
 "atlas": {
  "title": "Atlas of Remote Islands",
  "author": "Judith Schalansky",
  "fmt": {
   "en": "Atlas",
   "ro": "Atlas"
  },
  "time": "3 h",
  "blurb": {
   "en": "Fifty remote islands, each with a hand-drawn map and a short true story.",
   "ro": "Cincizeci de insule izolate, fiecare cu o hartă desenată și o scurtă poveste adevărată."
  },
  "why": {
   "en": "Outside your shelf: real places that read like fantasy.",
   "ro": "Din afara raftului tău: locuri reale care se citesc ca fantasy."
  }
 },
 "spirited": {
  "film": true,
  "title": "Spirited Away",
  "by": "Hayao Miyazaki",
  "year": "2001",
  "genre": {
   "en": "Animation",
   "ro": "Animație"
  },
  "runtime": "2 h 5 min",
  "blurb": {
   "en": "A girl is trapped in a bathhouse for spirits and has to work to free her parents.",
   "ro": "O fată rămâne prinsă într-o baie publică pentru spirite și trebuie să muncească pentru a-și elibera părinții."
  },
  "why": {
   "en": "A fantasy world built down to the last detail.",
   "ro": "O lume fantasy construită până la ultimul detaliu."
  }
 },
 "leguin": {
  "quote": true,
  "text": {
   "en": "The only thing that makes life possible is permanent, intolerable uncertainty: not knowing what comes next.",
   "ro": "Singurul lucru care face viața posibilă este incertitudinea permanentă, de nesuportat: să nu știi ce urmează."
  },
  "who": "Ursula K. Le Guin",
  "src": "The Left Hand of Darkness",
  "year": "1969",
  "title": {
   "en": "Not knowing what comes next",
   "ro": "Să nu știi ce urmează"
  },
  "blurb": {
   "en": "From The Left Hand of Darkness, in a chapter about foretelling the future.",
   "ro": "Din The Left Hand of Darkness, dintr-un capitol despre prezicerea viitorului."
  },
  "why": {
   "en": "For the week you don’t plan.",
   "ro": "Pentru săptămâna pe care n-o planifici."
  }
 },
 "jacobs": {
  "title": "The Death and Life of Great American Cities",
  "author": "Jane Jacobs",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "13 h",
  "bg": "#D9B45F",
  "fg": "#171615",
  "shape": "s",
  "blurb": {
   "en": "A 1961 case against top-down city planning, built from watching how real streets work.",
   "ro": "O pledoarie din 1961 împotriva urbanismului impus de sus, construită din observarea străzilor reale."
  },
  "why": {
   "en": "For anyone who people-watches from a bench.",
   "ro": "Pentru oricine privește oamenii de pe o bancă."
  }
 },
 "weschler": {
  "title": "Seeing Is Forgetting the Name of the Thing One Sees",
  "author": "Lawrence Weschler",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "8 h",
  "bg": "#F3E6D0",
  "fg": "#171615",
  "shape": "c",
  "blurb": {
   "en": "A portrait of the artist Robert Irwin and his move from painting to light and space.",
   "ro": "Un portret al artistului Robert Irwin și al trecerii lui de la pictură la lumină și spațiu."
  },
  "why": {
   "en": "How an artist learns to see.",
   "ro": "Cum învață un artist să vadă."
  }
 },
 "sontag": {
  "title": "Notes on “Camp”",
  "author": "Susan Sontag",
  "fmt": {
   "en": "Essay",
   "ro": "Eseu"
  },
  "time": "45 min",
  "bg": "#E85A2A",
  "fg": "#171615",
  "shape": "h",
  "blurb": {
   "en": "A 1964 essay in numbered notes on camp as a sensibility.",
   "ro": "Un eseu din 1964, în note numerotate, despre camp ca sensibilitate."
  },
  "why": {
   "en": "The essay that made taste a serious subject.",
   "ro": "Eseul care a făcut din gust un subiect serios."
  }
 },
 "flatland": {
  "title": "Flatland",
  "author": "Edwin A. Abbott",
  "fmt": {
   "en": "Novella",
   "ro": "Nuvelă"
  },
  "time": "2 h 20 min",
  "text": "flatland",
  "blurb": {
   "en": "An 1884 novella set in a two-dimensional world: part geometry, part satire of Victorian society. Free on Project Gutenberg, online or as an EPUB.",
   "ro": "O nuvelă din 1884 într-o lume cu două dimensiuni: parte geometrie, parte satiră a societății victoriene. Gratuită pe Project Gutenberg, online sau ca EPUB."
  },
  "why": {
   "en": "Outside your shelf: geometry as social satire.",
   "ro": "Din afara raftului tău: geometria ca satiră socială."
  }
 },
 "columbus": {
  "film": true,
  "title": "Columbus",
  "by": "Kogonada",
  "year": "2017",
  "genre": {
   "en": "Drama",
   "ro": "Dramă"
  },
  "runtime": "1 h 44 min",
  "blurb": {
   "en": "A visitor and a young local woman walk through the modernist buildings of Columbus, Indiana.",
   "ro": "Un vizitator și o tânără din oraș se plimbă printre clădirile moderniste din Columbus, Indiana."
  },
  "why": {
   "en": "Architecture as the main character.",
   "ro": "Arhitectura ca personaj principal."
  }
 },
 "corbusier": {
  "quote": true,
  "text": {
   "en": "Architecture is the masterly, correct and magnificent play of masses brought together in light.",
   "ro": "Arhitectura este jocul savant, corect și magnific al volumelor reunite în lumină."
  },
  "who": "Le Corbusier",
  "src": "Towards a New Architecture",
  "year": "1923",
  "title": {
   "en": "Masses brought together in light",
   "ro": "Volume reunite în lumină"
  },
  "blurb": {
   "en": "From Towards a New Architecture (1923), in Frederick Etchells’ English translation.",
   "ro": "Din Spre o arhitectură (1923)."
  },
  "why": {
   "en": "For the light in your room this weekend.",
   "ro": "Pentru lumina din camera ta, în weekendul ăsta."
  }
 },
 "popov": {
  "title": "A învăța să înveți",
  "author": "Ștefan Popov",
  "fmt": {
   "en": "TEDx talk · Romanian",
   "ro": "TEDx · în română"
  },
  "time": "18 min",
  "bg": "#D9B45F",
  "fg": "#171615",
  "shape": "c",
  "url": "https://www.youtube.com/watch?v=x3Sd6pBYuCs",
  "act": "watch",
  "video": true,
  "embed": "https://www.youtube-nocookie.com/embed/x3Sd6pBYuCs?autoplay=1&rel=0",
  "blurb": {
   "en": "A psychotherapist on learning how to learn, and on the culture around education. In Romanian.",
   "ro": "Un psihoterapeut despre cum înveți să înveți și despre cultura din jurul educației. În limba română."
  },
  "why": {
   "en": "Psychology and education, in one talk.",
   "ro": "Psihologie și educație, într-un singur discurs."
  }
 },
 "bravo": {
  "title": "Challenge-ul generației noastre",
  "author": "Mircea Bravo",
  "fmt": {
   "en": "TEDx talk · Romanian",
   "ro": "TEDx · în română"
  },
  "time": "14 min",
  "bg": "#F5C2B8",
  "fg": "#171615",
  "shape": "q",
  "url": "https://www.youtube.com/watch?v=sKtRzKKGdrk",
  "act": "watch",
  "video": true,
  "embed": "https://www.youtube-nocookie.com/embed/sKtRzKKGdrk?autoplay=1&rel=0",
  "blurb": {
   "en": "A comedian on what constant notifications and other people’s lives on social media do to us. In Romanian.",
   "ro": "Un comedian despre ce ne fac notificările continue și viețile altora de pe rețelele sociale. În limba română."
  },
  "why": {
   "en": "Humour with a point.",
   "ro": "Umor cu o idee în spate."
  }
 },
 "pierson": {
  "title": "Fiecare copil are nevoie de un campion",
  "author": "Rita Pierson",
  "fmt": {
   "en": "TED talk · RO subtitles",
   "ro": "TED · subtitrat în română"
  },
  "time": "8 min",
  "bg": "#F5C2B8",
  "fg": "#171615",
  "shape": "q",
  "url": "https://www.ted.com/talks/rita_pierson_every_kid_needs_a_champion?language=ro",
  "act": "watch",
  "video": true,
  "embed": "https://embed.ted.com/talks/lang/ro/rita_pierson_every_kid_needs_a_champion",
  "blurb": {
   "en": "A teacher of forty years on why every child needs an adult who believes in them. Funny, warm and short.",
   "ro": "O profesoară cu 40 de ani de catedră despre de ce fiecare copil are nevoie de un adult care să creadă în el. Amuzantă, caldă și scurtă."
  },
  "why": {
   "en": "Education, told with a lot of humour.",
   "ro": "Educație, spusă cu mult umor."
  }
 },
 "robinsondv": {
  "title": "Cum scoatem învățământul din Valea Morții?",
  "author": "Ken Robinson",
  "fmt": {
   "en": "TED talk · RO subtitles",
   "ro": "TED · subtitrat în română"
  },
  "time": "19 min",
  "bg": "#BFE1DB",
  "fg": "#171615",
  "shape": "h",
  "url": "https://www.ted.com/talks/ken_robinson_how_to_escape_education_s_death_valley?language=ro",
  "act": "watch",
  "video": true,
  "embed": "https://embed.ted.com/talks/lang/ro/ken_robinson_how_to_escape_education_s_death_valley",
  "blurb": {
   "en": "Three principles for how minds grow, and how schools work against them. With Romanian subtitles.",
   "ro": "Trei principii despre cum se dezvoltă mintea și cum le încalcă școala. Cu subtitrare în română."
  },
  "why": {
   "en": "Education, told with a lot of humour.",
   "ro": "Educația, povestită cu mult umor."
  }
 },
 "robinson": {
  "title": "Do Schools Kill Creativity?",
  "author": "Ken Robinson",
  "fmt": {
   "en": "TED talk",
   "ro": "TED talk"
  },
  "time": "19 min",
  "bg": "#D9B45F",
  "fg": "#171615",
  "shape": "h",
  "url": "https://www.ted.com/talks/sir_ken_robinson_do_schools_kill_creativity",
  "act": "watch",
  "video": true,
  "embed": "https://embed.ted.com/talks/sir_ken_robinson_do_schools_kill_creativity",
  "blurb": {
   "en": "A very funny case for schools that grow creativity instead of educating it out of children.",
   "ro": "O pledoarie foarte amuzantă pentru o școală care crește creativitatea, în loc s-o scoată din copii."
  },
  "why": {
   "en": "Education, told by the funniest person in the room.",
   "ro": "Educația, povestită de cel mai amuzant om din sală."
  }
 },
 "sivers": {
  "title": "How to Start a Movement",
  "author": "Derek Sivers",
  "fmt": {
   "en": "TED talk",
   "ro": "TED talk"
  },
  "time": "3 min",
  "bg": "#CDBB98",
  "fg": "#171615",
  "shape": "q",
  "url": "https://www.ted.com/talks/derek_sivers_how_to_start_a_movement",
  "act": "watch",
  "video": true,
  "embed": "https://embed.ted.com/talks/derek_sivers_how_to_start_a_movement",
  "blurb": {
   "en": "The founder of CD Baby uses one dancing guy at a festival to show how movements, and startups, really get going.",
   "ro": "Fondatorul CD Baby arată, cu un singur om care dansează la un festival, cum pornesc de fapt mișcările și startup-urile."
  },
  "why": {
   "en": "Three minutes on why the first follower matters more than the founder.",
   "ro": "Trei minute despre de ce primul care te urmează contează mai mult decât fondatorul."
  }
 },
 "fisher": {
  "title": "The Brain in Love",
  "author": "Helen Fisher",
  "fmt": {
   "en": "TED talk",
   "ro": "TED talk"
  },
  "time": "16 min",
  "bg": "#F5C2B8",
  "fg": "#171615",
  "shape": "c",
  "url": "https://www.ted.com/talks/helen_fisher_the_brain_in_love",
  "act": "watch",
  "video": true,
  "embed": "https://embed.ted.com/talks/helen_fisher_the_brain_in_love",
  "blurb": {
   "en": "An anthropologist puts people who are madly in love into a brain scanner, and people who were just dumped.",
   "ro": "O antropologă pune într-un scanner cerebral oameni îndrăgostiți nebunește și oameni tocmai părăsiți."
  },
  "why": {
   "en": "Romance and psychology, in one talk.",
   "ro": "Romantism și psihologie, într-un singur discurs."
  }
 },
 "wright": {
  "title": "Edgar Wright: How to Do Visual Comedy",
  "author": "Every Frame a Painting",
  "fmt": {
   "en": "Video essay",
   "ro": "Eseu video"
  },
  "time": "7 min",
  "bg": "#E85A2A",
  "fg": "#171615",
  "shape": "l",
  "url": "https://www.youtube.com/watch?v=3FOzD4Sfgag",
  "act": "watch",
  "video": true,
  "embed": "https://www.youtube-nocookie.com/embed/3FOzD4Sfgag?autoplay=1&rel=0",
  "blurb": {
   "en": "A video essay on how a director makes jokes with framing, camera moves, cuts and sound.",
   "ro": "Un eseu video despre cum face un regizor glume din încadrare, mișcări de cameră, tăieturi și sunet."
  },
  "why": {
   "en": "Seven minutes that will change how you cut your next reel.",
   "ro": "Șapte minute care schimbă felul în care îți tai următorul reel."
  }
 },
 "pg": {
  "title": "Do Things That Don’t Scale",
  "author": "Paul Graham",
  "fmt": {
   "en": "Essay",
   "ro": "Eseu"
  },
  "time": "20 min",
  "bg": "#BFE1DB",
  "fg": "#171615",
  "shape": "s",
  "url": "https://paulgraham.com/ds.html",
  "act": "read",
  "blurb": {
   "en": "The Y Combinator founder on why early startups should recruit users by hand and delight them one by one.",
   "ro": "Fondatorul Y Combinator despre de ce un startup la început trebuie să-și caute utilizatorii de mână, unul câte unul."
  },
  "why": {
   "en": "The startup essay founders quote most.",
   "ro": "Eseul despre startup-uri pe care fondatorii îl citează cel mai des."
  }
 },
 "orwell": {
  "title": "Politics and the English Language",
  "author": "George Orwell",
  "fmt": {
   "en": "Essay",
   "ro": "Eseu"
  },
  "time": "30 min",
  "bg": "#F3E6D0",
  "fg": "#171615",
  "shape": "a",
  "url": "https://orwell.substack.com/p/politics-and-the-english-language",
  "act": "read",
  "blurb": {
   "en": "A 1946 essay on how vague political language hides what is really being done, and how to write against it.",
   "ro": "Un eseu din 1946 despre cum limbajul politic vag ascunde ce se întâmplă de fapt, și cum să scrii împotriva lui."
  },
  "why": {
   "en": "Politics, read through the words it uses.",
   "ro": "Politica, citită prin cuvintele pe care le folosește."
  }
 },
 "howl": {
  "title": "Howl’s Moving Castle",
  "author": "Diana Wynne Jones",
  "fmt": {
   "en": "Book",
   "ro": "Carte"
  },
  "time": "6 h",
  "bg": "#2D4FA0",
  "fg": "#F3E6D0",
  "shape": "a",
  "blurb": {
   "en": "A young hatter is cursed into an old woman and moves into the walking castle of a vain, heartbreaking wizard.",
   "ro": "O tânără pălărieră e blestemată să devină bătrână și se mută în castelul umblător al unui vrăjitor vanitos."
  },
  "why": {
   "en": "Fantasy and romance, with a lot of wit.",
   "ro": "Fantasy și romantism, cu mult umor."
  }
 },
 "nacirema": {
  "title": "Body Ritual among the Nacirema",
  "author": "Horace Miner",
  "fmt": {
   "en": "Essay",
   "ro": "Eseu"
  },
  "time": "15 min",
  "bg": "#CDBB98",
  "fg": "#171615",
  "shape": "c",
  "blurb": {
   "en": "A 1956 anthropology classic that describes a strange tribe’s daily rituals. Read closely: the tribe is very familiar.",
   "ro": "Un clasic al antropologiei din 1956 care descrie ritualurile zilnice ale unui trib ciudat. Citește atent: tribul îți e foarte cunoscut."
  },
  "why": {
   "en": "Anthropology that turns the lens back on us.",
   "ro": "Antropologie care întoarce privirea spre noi."
  }
 },
 "achor": {
  "title": "The Happy Secret to Better Work",
  "author": "Shawn Achor",
  "fmt": {
   "en": "TED talk",
   "ro": "TED talk"
  },
  "time": "12 min",
  "bg": "#D9B45F",
  "fg": "#171615",
  "shape": "c",
  "url": "https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work",
  "act": "watch",
  "video": true,
  "embed": "https://embed.ted.com/talks/shawn_achor_the_happy_secret_to_better_work",
  "blurb": {
   "en": "A psychologist argues, very funnily, that happiness makes us better at work, not the other way round.",
   "ro": "Un psiholog susține, foarte amuzant, că fericirea ne face mai buni la muncă, nu invers."
  },
  "why": {
   "en": "Psychology that makes you laugh.",
   "ro": "Psihologie la care râzi."
  }
 },
 "urban": {
  "title": "Inside the Mind of a Master Procrastinator",
  "author": "Tim Urban",
  "fmt": {
   "en": "TED talk",
   "ro": "TED talk"
  },
  "time": "14 min",
  "bg": "#F5C2B8",
  "fg": "#171615",
  "shape": "q",
  "url": "https://www.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator",
  "act": "watch",
  "video": true,
  "embed": "https://embed.ted.com/talks/tim_urban_inside_the_mind_of_a_master_procrastinator",
  "blurb": {
   "en": "A writer tours the inside of his own procrastinating mind, with a monkey, a panic monster and a calendar of a whole life.",
   "ro": "Un scriitor ne plimbă prin propria minte care amână totul: o maimuță, un monstru al panicii și calendarul unei vieți întregi."
  },
  "why": {
   "en": "Fourteen minutes you won’t put off.",
   "ro": "Paisprezece minute pe care n-o să le amâni."
  }
 },
 "powers": {
  "title": "Powers of Ten",
  "author": "Charles & Ray Eames",
  "fmt": {
   "en": "Short film",
   "ro": "Film scurt"
  },
  "time": "9 min",
  "bg": "#333331",
  "fg": "#F3E6D0",
  "shape": "s",
  "url": "https://www.youtube.com/watch?v=0fKBhvDjuy0",
  "act": "watch",
  "video": true,
  "embed": "https://www.youtube-nocookie.com/embed/0fKBhvDjuy0?autoplay=1&rel=0",
  "blurb": {
   "en": "A 1977 film that zooms from a picnic in Chicago out to the edge of the universe, then into a single atom.",
   "ro": "Un film din 1977 care pornește de la un picnic în Chicago, ajunge la marginea universului, apoi intră într-un singur atom."
  },
  "why": {
   "en": "Nine minutes on scale, by two designers.",
   "ro": "Nouă minute despre scară, făcute de doi designeri."
  }
 },
 "egg": {
  "title": "The Egg",
  "author": "Andy Weir · Kurzgesagt",
  "fmt": {
   "en": "Animated story",
   "ro": "Poveste animată"
  },
  "time": "8 min",
  "bg": "#BFE1DB",
  "fg": "#171615",
  "shape": "a",
  "url": "https://www.youtube.com/watch?v=h6fcK_fRYaI",
  "act": "watch",
  "video": true,
  "embed": "https://www.youtube-nocookie.com/embed/h6fcK_fRYaI?autoplay=1&rel=0",
  "blurb": {
   "en": "A short story by the author of The Martian, animated: a man meets God right after he dies.",
   "ro": "O povestire scurtă a autorului cărții The Martian, animată: un om stă de vorbă cu Dumnezeu imediat după ce moare."
  },
  "why": {
   "en": "Eight minutes that change how you look at strangers.",
   "ro": "Opt minute care schimbă felul în care te uiți la străini."
  }
 },
 "insideout": {
  "film": true,
  "title": "Inside Out",
  "by": "Pete Docter",
  "year": "2015",
  "genre": {
   "en": "Animation",
   "ro": "Animație"
  },
  "runtime": "1 h 35 min",
  "blurb": {
   "en": "Five emotions run the mind of an 11-year-old girl after her family moves to a new city.",
   "ro": "Cinci emoții conduc mintea unei fete de 11 ani după ce familia ei se mută într-un oraș nou."
  },
  "why": {
   "en": "Psychology, as a comedy.",
   "ro": "Psihologie, ca o comedie."
  }
 }
};

export const shelves = [
 {
  "name": {
   "en": "Mind and behaviour",
   "ro": "Minte și comportament"
  },
  "colour": "#2D4FA0",
  "colourIn": "#223E82",
  "hand": "#F7F4EE",
  "stickers": [
   "brain",
   "crystal-ball",
   "owl",
   "thought-balloon",
   "candle"
  ],
  "genres": {
   "en": [
    "Psychology",
    "Philosophy",
    "True crime"
   ],
   "ro": [
    "Psihologie",
    "Filozofie",
    "True crime"
   ]
  },
  "picks": [
   "sacks",
   "capote",
   "nagel"
  ],
  "wild": "octopus",
  "film": "tis",
  "quote": "jamesq"
 },
 {
  "name": {
   "en": "Tech, AI and building",
   "ro": "Tehnologie, AI și construit"
  },
  "colour": "#7E9C7A",
  "colourIn": "#667F62",
  "hand": "#F7F4EE",
  "stickers": [
   "robot",
   "laptop",
   "light-bulb",
   "gear",
   "rocket"
  ],
  "genres": {
   "en": [
    "AI",
    "Design",
    "Building"
   ],
   "ro": [
    "AI",
    "Design",
    "Construit"
   ]
  },
  "picks": [
   "kidder",
   "norman",
   "sutton"
  ],
  "wild": "lifecycle",
  "film": "alphago",
  "quote": "kay"
 },
 {
  "name": {
   "en": "Stories and other worlds",
   "ro": "Povești și alte lumi"
  },
  "colour": "#333331",
  "colourIn": "#232322",
  "hand": "#F7F4EE",
  "stickers": [
   "dragon",
   "castle",
   "video-game",
   "ringed-planet",
   "crescent-moon"
  ],
  "genres": {
   "en": [
    "Sci-fi",
    "Fantasy",
    "Games"
   ],
   "ro": [
    "SF",
    "Fantasy",
    "Jocuri"
   ]
  },
  "picks": [
   "canterville",
   "crystal",
   "accelerator"
  ],
  "wild": "walking",
  "film": "spirited",
  "quote": "leguin"
 },
 {
  "name": {
   "en": "Art, culture and society",
   "ro": "Artă, cultură și societate"
  },
  "colour": "#E85A2A",
  "colourIn": "#C2461D",
  "hand": "#F7F4EE",
  "stickers": [
   "artist-palette",
   "classical-building",
   "framed-picture",
   "pencil",
   "camera"
  ],
  "genres": {
   "en": [
    "Art",
    "Architecture",
    "Society"
   ],
   "ro": [
    "Artă",
    "Arhitectură",
    "Societate"
   ]
  },
  "picks": [
   "jacobs",
   "weschler",
   "sontag"
  ],
  "wild": "flatland",
  "film": "columbus",
  "quote": "corbusier"
 }
];

export const readers = {
 "k7r2m": {
  "lang": "en",
  "colour": "#D9B45F",
  "colourIn": "#B8953F",
  "hand": "#171615",
  "stickers": [
   "dragon",
   "castle",
   "video-game",
   "ringed-planet",
   "crescent-moon"
  ],
  "genres": [
   "Books",
   "Video games",
   "Sci-fi"
  ],
  "picks": [
   "canterville",
   "crystal",
   "accelerator"
  ],
  "wild": "walking",
  "film": "spirited",
  "quote": "leguin"
 },
 "p4w9x": {
  "lang": "en",
  "colour": "#333331",
  "colourIn": "#232322",
  "hand": "#F7F4EE",
  "stickers": [
   "robot",
   "laptop",
   "ringed-planet",
   "rocket",
   "gear"
  ],
  "genres": [
   "SF",
   "AI",
   "PC"
  ],
  "picks": [
   "machines",
   "moxon",
   "star"
  ],
  "wild": "walking",
  "film": "alphago",
  "quote": "kay"
 },
 "h3n8q": {
  "lang": "en",
  "colour": "#7E9C7A",
  "colourIn": "#667F62",
  "hand": "#F7F4EE",
  "stickers": [
   "robot",
   "laptop",
   "light-bulb",
   "gear",
   "rocket"
  ],
  "genres": [
   "Robotics",
   "Design",
   "Startups"
  ],
  "picks": [
   "sullivan",
   "barnum",
   "rur"
  ],
  "wild": "muir",
  "film": "columbus",
  "quote": "kay"
 },
 "z6c1v": {
  "lang": "en",
  "colour": "#2D4FA0",
  "colourIn": "#223E82",
  "hand": "#F7F4EE",
  "stickers": [
   "brain",
   "crystal-ball",
   "owl",
   "thought-balloon",
   "candle"
  ],
  "genres": [
   "Psychology",
   "Philosophy",
   "True crime"
  ],
  "picks": [
   "marie",
   "james",
   "urban"
  ],
  "wild": "walking",
  "film": "tis",
  "quote": "jamesq"
 },
 "m2t5j": {
  "lang": "en",
  "colour": "#F5C2B8",
  "colourIn": "#DDA396",
  "hand": "#171615",
  "stickers": [
   "dragon",
   "castle",
   "crescent-moon",
   "brain",
   "crystal-ball"
  ],
  "genres": [
   "Romance",
   "Fantasy",
   "Psychology"
  ],
  "picks": [
   "nightingale",
   "fisher",
   "achor"
  ],
  "wild": "powers",
  "film": "spirited",
  "quote": "leguin"
 },
 "b9f4d": {
  "lang": "en",
  "colour": "#E85A2A",
  "colourIn": "#C2461D",
  "hand": "#F7F4EE",
  "stickers": [
   "artist-palette",
   "classical-building",
   "framed-picture",
   "pencil",
   "camera"
  ],
  "genres": [
   "Art",
   "Anthropology",
   "Architecture"
  ],
  "picks": [
   "mrwh",
   "lilliput",
   "powers"
  ],
  "wild": "flatland",
  "film": "columbus",
  "quote": "corbusier"
 },
 "e5g7s": {
  "lang": "en",
  "colour": "#7F8F35",
  "colourIn": "#65732A",
  "hand": "#F7F4EE",
  "stickers": [
   "artist-palette",
   "classical-building",
   "framed-picture",
   "thought-balloon",
   "pencil"
  ],
  "genres": [
   "Art",
   "Philosophy",
   "Politics"
  ],
  "picks": [
   "civil",
   "egg",
   "powers"
  ],
  "wild": "frankenstein",
  "film": "columbus",
  "quote": "jamesq",
  "wildAsBook": true,
  "wildRibbon": "#2F7A4A"
 },
 "r8u3y": {
  "lang": "en",
  "colour": "#CDBB98",
  "colourIn": "#B09F7E",
  "hand": "#171615",
  "stickers": [
   "rocket",
   "light-bulb",
   "camera",
   "crystal-ball",
   "brain"
  ],
  "genres": [
   "Startups",
   "Hypnosis",
   "Reel editing"
  ],
  "picks": [
   "barnum",
   "coue",
   "wright"
  ],
  "wild": "powers",
  "film": "alphago",
  "quote": "jamesq"
 },
 "h6m2r": {
  "lang": "en",
  "private": true,
  "petals": true,
  "colour": "#7A5C9E",
  "colourIn": "#614884",
  "hand": "#F7F4EE",
  "stickers": [
   "cherry-blossom",
   "dragon",
   "crossed-swords",
   "crown",
   "sparkles"
  ],
  "genres": [
   "Fantasy",
   "Romance",
   "Action"
  ],
  "picks": [
   "peppercarrot",
   "yourthrone",
   "orv"
  ],
  "wild": "lookback",
  "film": "spirited",
  "quote": "leguin"
 },
 "a1x6w": {
  "lang": "ro",
  "colour": "#C8302B",
  "colourIn": "#A32520",
  "hand": "#F7F4EE",
  "stickers": [
   "brain",
   "owl",
   "thought-balloon",
   "pencil",
   "light-bulb"
  ],
  "genres": [
   "Psihologie",
   "Educație",
   "Umor"
  ],
  "picks": [
   "popov",
   "pierson",
   "robinsondv"
  ],
  "wild": "taramea",
  "film": "insideout",
  "quote": "jamesq",
  "wildAsBook": true
 }
};

export const t = {
 "en": {
  "edition": "No. 1",
  "delivered": "Delivered Monday",
  "deliveredOn": "Delivered {d}",
  "no": "No. 1",
  "pick": "Pick",
  "wildTip": "Wildcard · outside your usual shelf",
  "wildcard": "Wildcard",
  "filmTip": "Film for the week",
  "weekend": "For the weekend",
  "quoteTip": "A line for the weekend",
  "from": "from",
  "runtime": "Runtime",
  "admit": "Admit",
  "one": "one",
  "journalAria": "Your reading journal",
  "journalTip": "Your journal",
  "myJournal": "my journal",
  "journalSub": "This week",
  "openAria": "Open this week’s box",
  "hand1": "this week is",
  "hand2": "worth keeping",
  "shipTo": "Ship to",
  "priority": "Priority · reads",
  "address": "Somewhere quiet, with a good chair",
  "meow": "meow",
  "caption": "3 picks, a wildcard, a film, a quote and your journal",
  "open": "Open the box",
  "close": "Close the box",
  "peek": "Peek at other shelves",
  "back": "Back to your box",
  "otherShelves": "Other shelves",
  "putBack": "Put it back",
  "read": "Read now",
  "readHere": "Read it here",
  "readOn": "Read on {s}",
  "cont": "Continue",
  "finished": "Finished",
  "watched": "watched",
  "readAgain": "Read it again",
  "contRead": "Continue reading · {p}%",
  "contFrom": "Continue from {t}",
  "backToBox": "Back to the box",
  "theEnd": "The end",
  "howWas": "How was it?",
  "loading": "Opening the text…",
  "readErr": "The text didn’t load. Check your connection and try again.",
  "inEnglish": "",
  "readPct": "read",
  "source": "Public domain",
  "readFree": "Read free",
  "watch": "Watch now",
  "want": "I want to read this",
  "wanted": "On your list ✓",
  "rates": [
   "Loved it",
   "It was fine",
   "Not for me"
  ],
  "kPick": "Pick {k} of 3 · This week",
  "kWild": "Wildcard · outside your usual shelf",
  "kFilm": "Film for the week",
  "kQuote": "A line for the weekend",
  "kJournal": "Your reading journal",
  "jTitle": "This week’s box",
  "jMeta": "Your ratings in yellow",
  "jBlurb": "Everything in this box, with how you rated it. Next week’s box learns from this.",
  "jWhy": "Rate a pick and it shows up here.",
  "notRated": "not rated yet",
  "interested": "Interested",
  "peekNote": "You’re peeking at another shelf.",
  "closePlayer": "Close video",
  "closeX": "Close",
  "unknownTitle": "This box needs your personal link",
  "unknownBody": "Ask Ana-Maria for the link she made for you."
 },
 "ro": {
  "edition": "Nr. 1",
  "delivered": "Livrat luni",
  "deliveredOn": "Livrat {d}",
  "no": "Nr. 1",
  "pick": "Alegerea",
  "wildTip": "Surpriza săptămânii · din afara raftului tău",
  "wildcard": "Surpriză",
  "filmTip": "Filmul săptămânii",
  "weekend": "Pentru weekend",
  "quoteTip": "Un rând pentru weekend",
  "from": "din",
  "runtime": "Durată",
  "admit": "Bilet",
  "one": "unul",
  "journalAria": "Jurnalul tău de lectură",
  "journalTip": "Jurnalul tău",
  "myJournal": "jurnalul meu",
  "journalSub": "Săptămâna asta",
  "openAria": "Deschide cutia săptămânii",
  "hand1": "săptămâna asta",
  "hand2": "merită păstrată",
  "shipTo": "Către",
  "priority": "Prioritar · lecturi",
  "address": "Undeva liniștit, cu un fotoliu bun",
  "meow": "miau",
  "caption": "3 alegeri, o surpriză, un film, un citat și jurnalul tău",
  "open": "Deschide cutia",
  "close": "Închide cutia",
  "peek": "Aruncă o privire la alte rafturi",
  "back": "Înapoi la cutia ta",
  "otherShelves": "Alte rafturi",
  "putBack": "Pune-l la loc",
  "read": "Citește acum",
  "readHere": "Citește aici",
  "readOn": "Citește pe {s}",
  "cont": "Continuă",
  "finished": "Terminat",
  "watched": "văzute",
  "readAgain": "Citește din nou",
  "contRead": "Continuă lectura · {p}%",
  "contFrom": "Continuă de la {t}",
  "backToBox": "Înapoi la cutie",
  "theEnd": "Sfârșit",
  "howWas": "Cum ți s-a părut?",
  "loading": "Se deschide textul…",
  "readErr": "Textul nu s-a încărcat. Verifică internetul și încearcă din nou.",
  "inEnglish": "text în engleză",
  "readPct": "citit",
  "source": "Domeniu public",
  "readFree": "Citește gratuit",
  "watch": "Urmărește acum",
  "want": "Vreau să citesc asta",
  "wanted": "E pe lista ta ✓",
  "rates": [
   "Mi-a plăcut mult",
   "A fost ok",
   "Nu e pentru mine"
  ],
  "kPick": "Alegerea {k} din 3 · Săptămâna asta",
  "kWild": "Surpriza săptămânii · din afara raftului tău",
  "kFilm": "Filmul săptămânii",
  "kQuote": "Un rând pentru weekend",
  "kJournal": "Jurnalul tău de lectură",
  "jTitle": "Cutia săptămânii",
  "jMeta": "Notele tale, cu galben",
  "jBlurb": "Tot ce e în cutie, cu nota ta. Cutia de săptămâna viitoare învață din asta.",
  "jWhy": "Dă o notă unei alegeri și apare aici.",
  "notRated": "fără notă încă",
  "interested": "Mă interesează",
  "peekNote": "Te uiți la alt raft.",
  "closePlayer": "Închide clipul",
  "closeX": "Închide",
  "unknownTitle": "Cutia asta are nevoie de linkul tău personal",
  "unknownBody": "Cere-i Anei-Maria linkul făcut pentru tine."
 }
};

export const stickers = {
 "brain": "<g fill=\"none\"><path fill=\"#ff6dc6\" d=\"M30.893 15c-.849-7.317-7.059-13-14.604-13h-1.232C7.293 2 1 8.293 1 16.057A4.943 4.943 0 0 0 5.943 21h2.082a5.5 5.5 0 0 0 5.475 5H24a7 7 0 0 0 7-7v-2.289c0-.58-.042-1.149-.107-1.711\"/><path fill=\"#f70a8d\" d=\"M25 25.982v3.604a.75.75 0 0 1-1.28.53L19.604 26zM10.178 7.536a.285.285 0 0 0 .199-.249c.073-.87.131-1.743.123-2.628c-.279.754-.5 1.518-.708 2.284a8.13 8.13 0 0 0-4.843 2.728C3.667 11.148 2.932 13.106 3.055 15c.529-1.808 1.396-3.402 2.61-4.685a10.37 10.37 0 0 1 4.457-2.762zm9.504-2.377c-.27-.565-.747-1.025-1.31-1.337c-.562-.32-1.22-.473-1.872-.481c-.652.01-1.309.163-1.871.483c-.562.311-1.04.771-1.311 1.335c1.109-.543 2.123-.825 3.182-.818c1.059-.005 2.07.276 3.182.818m-8.627 9.939a5 5 0 0 0-.879.379a2 2 0 0 0-.043-.274a2.5 2.5 0 0 0-.658-1.177c-.641-.644-1.677-.935-2.475-.526c.775.402 1.301.759 1.768 1.232c.319.316.584.664.847 1.091c-.25.177-.492.367-.711.581c-.595.606-1.061 1.345-1.308 2.15c-.253.8-.304 1.659-.096 2.446c.402-1.562 1.081-2.866 2.11-3.89c1.021-1.031 2.328-1.71 3.89-2.11c-.787-.206-1.646-.155-2.445.098m11.987 4.44c-.42.077-.979-.002-1.531-.01l-1.639-.028q-1.097.009-2.194.055c.507-.553.715-1.413.322-2.055c-.403.645-.705 1.039-1.086 1.414c-.263.265-.54.494-.901.746c-.898.075-1.796.177-2.694.34c2.185.396 4.369.485 6.554.5l.356-.006c.259.193.478.381.686.592c.379.376.681.77 1.086 1.414c.209-.329.248-.73.17-1.106c-.065-.347-.25-.661-.485-.929l.646-.028c.262-.002.624-.041.911-.146c1.231-.37 1.995-1.686 1.759-2.79c-.21 1.097-1.045 1.884-1.96 2.037m6.323-2.675c-.271-.866-.774-1.659-1.416-2.312c-.653-.641-1.447-1.144-2.313-1.415a5.2 5.2 0 0 0-1.635-.245c.615-.642 1.1-1.413 1.363-2.255c.279-.86.342-1.783.136-2.636c-.4 1.693-1.133 3.129-2.257 4.243c-1.116 1.123-2.55 1.854-4.243 2.257c.853.208 1.777.145 2.637-.135c.747-.234 1.434-.648 2.03-1.167c1.401.425 2.615 1.088 3.577 2.058c1.123 1.116 1.854 2.55 2.257 4.243c.207-.852.144-1.776-.136-2.636\"/></g>",
 "crystal-ball": "<g fill=\"none\"><path fill=\"#533566\" d=\"M16 27c6.627 0 12-5.373 12-12S22.627 3 16 3S4 8.373 4 15s5.373 12 12 12\"/><path fill=\"#b4acbc\" d=\"M24 24H8l-.921 4.18c-.333.897.433 1.82 1.512 1.82h14.822c1.078 0 1.834-.923 1.512-1.82z\"/><path fill=\"#fcd53f\" d=\"M14.205 6.264a.5.5 0 0 1-.26-.261l-.38-.897a.19.19 0 0 0-.34 0l-.38.897a.48.48 0 0 1-.26.261l-.48.222a.192.192 0 0 0 0 .343l.48.221c.12.05.21.152.26.262l.38.897a.19.19 0 0 0 .34 0l.38-.897a.48.48 0 0 1 .26-.262l.48-.221a.192.192 0 0 0 0-.343zm9.915 4.54a.73.73 0 0 1-.36-.373l-.54-1.28a.274.274 0 0 0-.49 0l-.54 1.28a.73.73 0 0 1-.36.373l-.68.312c-.2.1-.2.393 0 .494l.68.312c.16.07.29.211.36.373l.54 1.28c.1.2.39.2.49 0l.54-1.28a.72.72 0 0 1 .36-.373l.68-.312c.2-.101.2-.393 0-.494zM12.586 14.03c.139.352.398.636.73.792l1.379.655c.407.215.407.83 0 1.046l-1.378.655c-.324.156-.592.44-.73.792l-1.092 2.707a.54.54 0 0 1-.99 0L9.414 17.97a1.46 1.46 0 0 0-.73-.792l-1.379-.655c-.407-.215-.407-.83 0-1.046l1.378-.655c.324-.156.592-.44.73-.792l1.092-2.707a.54.54 0 0 1 .99 0z\"/></g>",
 "owl": "<g fill=\"none\"><path fill=\"#6d4534\" d=\"M26.714 2a4.8 4.8 0 0 1-1.146 3.122A6.12 6.12 0 0 1 27 9.062c0 1.528-.307 2.727-.86 3.666c.554 1.314.86 2.757.86 4.272a11 11 0 0 1-5.933 9.766l.12 1.234l-5.228.53l-5.15-.53l.123-1.235A11 11 0 0 1 5 17c0-1.546.319-3.017.894-4.351c-.524-.927-.814-2.102-.814-3.588c0-1.5.543-2.877 1.432-3.939A4.8 4.8 0 0 1 5.366 2h5.649c1.077 0 1.987.357 2.768 1h4.504c.78-.643 1.634-1 2.71-1z\"/><path fill=\"#ffdea7\" d=\"M7.84 14.596C9.78 15.74 12.573 16 15.67 16h.74c3.061 0 5.828-.253 7.765-1.366c.295.858.455 1.779.455 2.736C24.63 22.064 20.77 28 16 28s-8.63-5.936-8.63-10.63c0-.97.165-1.904.47-2.774\"/><path fill=\"#ff822d\" d=\"M14.545 13h2.99a1.5 1.5 0 0 0-1.49-1.5c-.827 0-1.5.673-1.5 1.5M16 28c1.83 0 3.556-.447 5.074-1.238c.47.737.783 1.582.895 2.49c.05.41-.29.748-.704.748h-10.53c-.414 0-.755-.337-.704-.748a6 6 0 0 1 .897-2.488A10.95 10.95 0 0 0 16 28\"/><path fill=\"#1c1c1c\" d=\"M14 9a4 4 0 1 1-8 0a4 4 0 0 1 8 0m12 0a4 4 0 1 1-8 0a4 4 0 0 1 8 0\"/><path fill=\"#fcd53f\" d=\"M13.748 9.514a3.305 3.305 0 1 1-6.61 0a3.305 3.305 0 0 1 6.61 0m11.093 0a3.305 3.305 0 1 1-6.61 0a3.305 3.305 0 0 1 6.61 0\"/><path fill=\"#533566\" d=\"M12.479 9.514a2.035 2.035 0 1 1-4.071 0a2.035 2.035 0 0 1 4.07 0m11.094 0a2.035 2.035 0 1 1-4.07 0a2.035 2.035 0 0 1 4.07 0\"/></g>",
 "thought-balloon": "<path fill=\"#e1d8ec\" d=\"M26.807 9.569A4.68 4.68 0 0 1 30 14.005c0 2.072-1.351 3.813-3.224 4.436c.04.252.08.513.08.785c0 2.595-2.092 4.698-4.674 4.698c-1.102 0-2.093-.403-2.893-1.037A3.65 3.65 0 0 1 15.984 25c-1.462 0-2.713-.865-3.304-2.113a4.58 4.58 0 0 1-2.893 1.037c-2.582 0-4.675-2.103-4.675-4.698c0-.262.038-.506.076-.758l.004-.027A4.68 4.68 0 0 1 2 14.005c0-2.072 1.341-3.812 3.203-4.446a5 5 0 0 1-.08-.785c0-2.595 2.093-4.698 4.675-4.698c1.101 0 2.093.403 2.893 1.036A3.65 3.65 0 0 1 15.996 3c1.472 0 2.723.865 3.324 2.123a4.58 4.58 0 0 1 2.893-1.037c2.582 0 4.675 2.103 4.675 4.698c0 .262-.038.506-.076.758zM7 26.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0\"/>",
 "candle": "<g fill=\"none\"><path fill=\"#ffdea7\" d=\"M19.629 30h-7.913c-.78 0-1.412-.631-1.412-1.412V15.47c0-.78.632-1.412 1.412-1.412h7.913c.78 0 1.412.632 1.412 1.412v13.118c0 .78-.632 1.412-1.412 1.412\"/><path fill=\"#9b9b9b\" d=\"M16.479 9.732h-1.613v2.372h1.613z\"/><path fill=\"#ffce7c\" d=\"M20.54 11.45h-9.735c-.997 0-1.805.808-1.805 1.804v4.643c0 .79.634 1.433 1.42 1.448c.812.015 1.476-.674 1.476-1.486v-2.345c0-.252.204-.455.456-.455h2.94c.192 0 .348.155.348.348v.764c0 .812.665 1.501 1.476 1.486a1.447 1.447 0 0 0 1.42-1.448v-.695a.456.456 0 1 1 .912 0v4.638c0 .812.664 1.502 1.476 1.486a1.447 1.447 0 0 0 1.42-1.448v-6.935c0-.997-.807-1.806-1.803-1.806\"/><path fill=\"#ffb02e\" d=\"m18.258 5.571l-1.85-3.15a.854.854 0 0 0-1.472 0l-1.855 3.16q-.036.058-.07.12L13 5.716a3.04 3.04 0 0 0-.373 1.585a3.066 3.066 0 0 0 3.004 2.927a3.047 3.047 0 0 0 2.627-4.658\"/><path fill=\"#fcd53f\" d=\"M15.673 9.036a1.663 1.663 0 1 0 0-3.326a1.663 1.663 0 0 0 0 3.326\"/></g>",
 "robot": "<g fill=\"none\"><path fill=\"#f8312f\" d=\"M5 3.5a1.5 1.5 0 0 1-1 1.415V12l2.16 5.487L4 23c-1.1 0-2-.9-2-1.998v-7.004a2 2 0 0 1 1-1.728V4.915A1.5 1.5 0 1 1 5 3.5m25.05.05c0 .681-.44 1.26-1.05 1.468V12.2c.597.347 1 .994 1 1.73v7.01c0 1.1-.9 2-2 2l-2.94-5.68L28 11.93V5.018a1.55 1.55 0 1 1 2.05-1.468\"/><path fill=\"#ffb02e\" d=\"M11 4.5A1.5 1.5 0 0 1 12.5 3h7a1.5 1.5 0 0 1 .43 2.938c-.277.082-.57.104-.847.186l-3.053.904l-3.12-.908c-.272-.08-.56-.1-.832-.18A1.5 1.5 0 0 1 11 4.5\"/><path fill=\"#cdc4d6\" d=\"M22.05 30H9.95C6.66 30 4 27.34 4 24.05V12.03C4 8.7 6.7 6 10.03 6h11.95C25.3 6 28 8.7 28 12.03v12.03c0 3.28-2.66 5.94-5.95 5.94\"/><path fill=\"#212121\" d=\"M9.247 18.5h13.506c2.33 0 4.247-1.919 4.247-4.25A4.257 4.257 0 0 0 22.753 10H9.247A4.257 4.257 0 0 0 5 14.25a4.257 4.257 0 0 0 4.247 4.25m4.225 7.5h5.056C19.34 26 20 25.326 20 24.5s-.66-1.5-1.472-1.5h-5.056C12.66 23 12 23.674 12 24.5s.66 1.5 1.472 1.5\"/><path fill=\"#00a6ed\" d=\"M10.25 12C9.56 12 9 12.56 9 13.25v2.5a1.25 1.25 0 1 0 2.5 0v-2.5c0-.69-.56-1.25-1.25-1.25m11.5 0c-.69 0-1.25.56-1.25 1.25v2.5a1.25 1.25 0 1 0 2.5 0v-2.5c0-.69-.56-1.25-1.25-1.25\"/></g>",
 "laptop": "<g fill=\"none\"><path fill=\"#d3d3d3\" d=\"m28 20l-12-1l-12 1l-1.98 8.891c-.11.766.975.609 1.48.609h25c.505 0 1.59.157 1.48-.609z\"/><path fill=\"#7167a4\" d=\"M27 2H5c-.55 0-1 .45-1 1v16.99h24V3c0-.55-.45-1-1-1\"/><path fill=\"#26c9fc\" d=\"M5 18.74V3.25c0-.14.11-.25.25-.25h21.5c.14 0 .25.11.25.25v15.49c0 .14-.11.25-.25.25H5.25c-.14 0-.25-.11-.25-.25\"/><path fill=\"#9b9b9b\" fill-rule=\"evenodd\" d=\"m27.27 21.28l.72 3.25a.38.38 0 0 1-.37.46H4.38c-.24 0-.42-.23-.37-.46l.72-3.25c.04-.17.19-.29.37-.29h21.8c.18 0 .33.12.37.29M8.186 24.5H6.753l.125-.75H8.28zm1.938 0H8.69l.094-.75h1.404zm1.838 0h-1.336l.062-.75h1.306zm1.85 0h-1.35l.032-.75h1.35zm1.938 0h-1.437l.031-.75h1.406zm1.937 0H16.25v-.75h1.406zm1.85 0h-1.35l-.03-.75h1.349zm1.837 0h-1.336l-.032-.75h1.306zm1.937 0h-1.435l-.063-.75h1.404zm1.936 0h-1.433l-.093-.75h1.4zm1.753 0h-1.247l-.125-.75h1.247zm-.333-2l.125.75h-1.247l-.125-.75zm-.167-1l.083.5h-1.246l-.084-.5zm-3.06 0h1.307l.083.5h-1.328zm-1.814 0h1.31l.062.5h-1.33zm-1.713 0h1.211l.042.5h-1.233zm-1.85 0h1.35l.02.5h-1.35zm-1.813 0h1.312l.021.5H16.25zm-1.812 0h1.312v.5h-1.333zm-1.85 0h1.35l-.022.5h-1.35zm-1.712 0h1.211l-.02.5h-1.233zm-1.812 0h1.31l-.042.5h-1.33zm-1.81 0H8.56l-.063.5H7.17zm-1.754 0h1.247l-.084.5H5.417zm-.292 1.75l.125-.75H6.58l-.125.75zM5 24.5l.125-.75h1.247l-.125.75zm20.038-1.25l-.125-.75h-1.349l.094.75zm-1.884 0l-.093-.75h-1.352l.063.75zm-1.884 0l-.062-.75h-1.254l.032.75zm-1.785 0l-.031-.75h-1.35l.032.75zm-1.85 0l-.031-.75H16.25v.75zM7.087 22.5l-.125.75h1.38l.094-.75zm1.852 0l-.093.75h1.382l.063-.75zm1.854 0l-.063.75h1.284l.032-.75zm1.753 0l-.031.75h1.35l.03-.75zm1.85 0l-.031.75h1.385v-.75z\" clip-rule=\"evenodd\"/><path fill=\"#9b9b9b\" d=\"M29.09 29a.9.9 0 0 0 .8-.49l.09.38l.003.023A.913.913 0 0 1 29.09 30H2.91c-.5 0-.91-.41-.91-.91c0-.07.01-.13.03-.19l.08-.38c.15.28.45.48.8.48zm-18.27-1.01h10.36c.16 0 .28-.15.24-.31l-.38-1.5a.255.255 0 0 0-.24-.19h-9.6c-.11 0-.21.08-.24.19l-.38 1.5c-.04.16.08.31.24.31\"/></g>",
 "light-bulb": "<g fill=\"none\"><path fill=\"#9b9b9b\" d=\"M17.651 22.27h-3.89c-.79 0-1.44.64-1.43 1.43v3.89c0 .79.64 1.43 1.43 1.43h.248a1.94 1.94 0 0 0 3.384 0h.258c.79 0 1.43-.64 1.43-1.43V23.7c0-.79-.64-1.43-1.43-1.43\"/><path fill=\"#fcd53f\" d=\"M18.161 23.13c.24 0 .43-.18.45-.41c.07-.86.44-2.95 2.46-5.19a8.66 8.66 0 0 0 3.29-6.31c.02-.24.03-.4.03-.5v-.1c-.06-4.78-3.93-8.62-8.7-8.62a8.69 8.69 0 0 0-8.69 8.6s-.01.24.03.64c.16 2.54 1.4 4.79 3.29 6.28c2.02 2.25 2.42 4.34 2.49 5.2c.02.23.21.41.45.41z\"/><path fill=\"#ffb02e\" d=\"M15.701 10.7c1.62 0 2.94 1.31 2.96 2.93v.08c0 .03 0 .07-.01.13c-.05.84-.46 1.63-1.12 2.15l-.07.05l-.06.06c-1.1 1.22-1.33 4.32-1.37 6.02h-.65c-.05-1.7-.29-4.8-1.39-6.02l-.06-.06l-.07-.05a2.96 2.96 0 0 1-1.12-2.17c0-.04-.01-.07-.01-.09v-.09c.03-1.62 1.36-2.94 2.97-2.94m0-1a3.96 3.96 0 0 0-2.45 7.07c1.2 1.34 1.14 6.36 1.14 6.36h2.64s-.08-5.02 1.13-6.35c.86-.68 1.43-1.71 1.5-2.88c.01-.11.01-.18.01-.23v-.04a3.97 3.97 0 0 0-3.97-3.93\"/><path fill=\"#d3d3d3\" d=\"M19.167 25.053a.5.5 0 1 0-.172-.986l-6.74 1.18a.5.5 0 1 0 .172.986zm-.05 2.15a.5.5 0 0 0-.172-.985l-6.65 1.17a.5.5 0 1 0 .173.984z\"/><path fill=\"#fff478\" d=\"M13.791 5.44c-1.11 1.92-.55 4.32 1.25 5.35s4.15.32 5.26-1.6s.55-4.32-1.25-5.35s-4.15-.32-5.26 1.6\"/></g>",
 "gear": "<g fill=\"none\"><path fill=\"#b4acbc\" d=\"M12.847 3.834A2 2 0 0 1 14.84 2h2.32a2 2 0 0 1 1.993 1.834l.235 2.825a.5.5 0 0 0 .821.34l2.164-1.831a2 2 0 0 1 2.706.112l1.64 1.64a2 2 0 0 1 .113 2.707l-1.83 2.163a.5.5 0 0 0 .34.822l2.824.235A2 2 0 0 1 30 14.84v2.32a2 2 0 0 1-1.834 1.993l-2.825.235a.5.5 0 0 0-.34.821l1.831 2.164a2 2 0 0 1-.112 2.706l-1.64 1.64a2 2 0 0 1-2.707.113l-2.164-1.83a.5.5 0 0 0-.82.34l-.236 2.824A2 2 0 0 1 17.16 30h-2.32a2 2 0 0 1-1.993-1.834l-.235-2.825a.5.5 0 0 0-.822-.34l-2.163 1.831a2 2 0 0 1-2.706-.112l-1.64-1.64a2 2 0 0 1-.113-2.707l1.83-2.164a.5.5 0 0 0-.34-.82l-2.824-.236A2 2 0 0 1 2 17.16v-2.32a2 2 0 0 1 1.834-1.993l2.825-.235a.5.5 0 0 0 .34-.822L5.168 9.628A2 2 0 0 1 5.28 6.92l1.64-1.64a2 2 0 0 1 2.707-.113l2.163 1.83a.5.5 0 0 0 .822-.34zM21 16a5 5 0 1 0-10 0a5 5 0 0 0 10 0\"/><path fill=\"#998ea4\" d=\"M24 16a8 8 0 1 1-16 0a8 8 0 0 1 16 0m-3.5 0a4.5 4.5 0 1 0-9 0a4.5 4.5 0 0 0 9 0\"/><path fill=\"#cdc4d6\" d=\"M10.5 16a5.5 5.5 0 1 1 11 0a5.5 5.5 0 0 1-11 0M21 16a5 5 0 1 0-10 0a5 5 0 0 0 10 0\"/></g>",
 "rocket": "<g fill=\"none\"><path fill=\"#ca0b4a\" d=\"M29.2 2.95c-.947-.947-2.7-.998-3.818-.425c-.913.314-1.874.667-2.854 1.063l.01.01c-2.575 1.095-6.427 3.04-9.51 5.902c-2.164 2.01-3.404 3.556-4.235 4.965l-5.298 1.95a1 1 0 0 0-.362 1.646l11.138 11.137a1 1 0 0 0 1.645-.362l2.204-5.986c1.608-.958 3.223-2.165 4.908-3.85c2.39-2.39 4.366-6.56 5.513-9.357l.009.008c.4-.99.758-1.961 1.074-2.883c.573-1.118.74-2.654-.424-3.818\"/><path fill=\"#f4f4f4\" d=\"M23.299 4.365c-2.517 1.04-6.478 2.978-9.59 5.868c-2.015 1.87-3.172 3.294-3.94 4.55c-.769 1.255-1.175 2.38-1.663 3.74l-.002.007c-.17.474-.35.977-.559 1.514l4.556 4.556c3.602-1.48 6.74-2.828 10.22-6.307c2.351-2.352 4.339-6.642 5.454-9.421z\"/><path fill=\"#9b9b9b\" d=\"M24.528 11.25a3.25 3.25 0 1 1-6.5 0a3.25 3.25 0 0 1 6.5 0\"/><path fill=\"#83cbff\" d=\"M23.528 11.25a2.25 2.25 0 1 1-4.5 0a2.25 2.25 0 0 1 4.5 0\"/><path fill=\"#ff8257\" d=\"M2.451 29.61C1.744 28.905 2.028 24 4.528 23c0 0 2.5-1 4.11.6c1.612 1.601.89 3.4.89 3.4c-.707 2.121-3.718 2.965-4.071 2.61c-.195-.194.156-.55 0-.706c-.157-.157-.398.022-1.06.353c-.472.236-1.663.637-1.946.354\"/><path fill=\"#533566\" d=\"M6.088 21.06a1.5 1.5 0 0 1 2.122 0l3.535 3.536a1.5 1.5 0 1 1-2.121 2.122l-3.536-3.536a1.5 1.5 0 0 1 0-2.121\"/><path fill=\"#f92f60\" d=\"M15.535 18.722c.442-1.2-.725-2.368-1.926-1.926l-7.114 2.619a1 1 0 0 0-.362 1.646l5.138 5.137a1 1 0 0 0 1.645-.362z\"/></g>",
 "dragon": "<g fill=\"none\"><path fill=\"#f70a8d\" d=\"M12.783 6.96h5.14c.3 0 .54.24.54.54v.6a2.32 2.32 0 0 1-2.306 2.32h1.626c.38 0 .69.31.69.69v1.7c0 1.76-1.067 3.19-3.19 3.19h-2.5zm16.19 11.03c-.64-.63-1.51-.99-2.41-.99h-1.25c-.18 0-.32-.15-.32-.32v-.95c0-.4-.33-.73-.73-.73h-2.71c-.98 0-1.89.48-2.45 1.28L16.493 20h7.49l-.01 7h4.71c.72 0 1.31-.58 1.31-1.31v-5.26c0-.92-.37-1.79-1.02-2.44\"/><path fill=\"#fcd53f\" d=\"M3.993 7.64c0 .28.22.5.5.5s.5-.22.5-.5V6.262c0-.498 0-.809.507-.809h1.688c.64 0 1.093-.462 1.343-1.052l.43-1.01c.1-.23.452-.297.692-.297h1.98c.46 0 .586-.22.586-.5s-.149-.477-.586-.477h-1.98c-.64 0-1.31.246-1.56.836l-.43 1.02c-.09.23-.236.48-.476.48h-1.57c-.844 0-1.624.297-1.624 1.847zm10.368-4.628h2.455c.11 0 .213.088.173.188l-.999 1.4a.1.1 0 0 1-.081.042h-1.517c-.669 0-.836.86-.852 1.379c-.022.67-1.635.79-1.635 0c0-1.485.755-3.008 2.455-3.008\"/><path fill=\"#00d26a\" d=\"M15.188 14.578c-.22 1.235-1.228 2.801-2.278 3.791c-1.21 1.142-3.02 1.543-3.8 2.834c-1.007 1.665.38 3.861 2.423 3.547c3.03-.797 3.748-5.5 6.94-7.125c2.41-1.227 4.848-1.57 7.62 1.063c1.415 1.342 1.9 3.283 1.9 5.172c0 2.86-1.65 6.14-5.41 6.14h-2.94c-.44 0-.69-.306-.69-.656c.125-2.424 2.89-1.695 3.531-2.235s.51-1.558.51-2.52V22.5l-.494-1H21l-4.213 5.07l-4.564 2.833L8.5 28.5c-.27-.12-1.007.59-1.267.44l-.5.77c-.12.18-.32.29-.54.29h-2.66c-.43 0-.68-.47-.44-.82l1.548-2.313L4 22.5l.5-3.5l5.5-4l.877-2H6.553c-.84 0-1.71-.956-1.71-1.605c0-.149.156-.446.344-.446h4.258c.16 0 .242-.194.13-.308l-.27-.274c-.22-.22-.54-.312-.797-.312h-3.59c-.652 0-1.012-.475-1.012-.995V6.99c0-.43.281-.763.797-.842c.69-.104 1.195.134 1.688.555c.19.17.462.287.722.287h1.08c.659 0 .412-.6 1.018-1.053s1.25-.39 3.055-.39h4.57c.258 0 .445 0 .445.24l-.114.554c-.16.62-.884 1.089-1.304 1.089s-.832-.078-.902.203c0 0 .375.328.375.967c-.005 1.952.07 4.744-.149 5.978\"/><path fill=\"#008463\" d=\"M4.672 7.676a.41.41 0 1 1 .82 0v.867a.41.41 0 0 1-.82 0z\"/><path fill=\"#1c1c1c\" d=\"M10 8.008a.5.5 0 0 1 1 0v1.057a.5.5 0 0 1-1 0z\"/><path fill=\"#fcd53f\" d=\"M4.64 26.86h-.005c-.903-1.156-1.428-2.835-1.447-4.227c-.01-.72.036-1.566.226-2.266c.602-2.43 2.334-3.99 4.469-5.039c.937-.46 1.994-1.278 1.994-2.328h1.277c.371 0 .479.047.479.471c0 .425-.623 1.824-1.415 2.408c-.255.187-.622.39-1.046.623c-1.454.802-3.567 1.966-4.014 4.132c-.512 2.474.133 4.304.445 4.882zm17.203-6.32c.64.03 1.13.56 1.16 1.2v1.44c-.01-.16-.04-.31-.1-.45c-.13-.28-.38-.51-.66-.62a1.4 1.4 0 0 0-.41-.07h-.04c-.08 0-.15.01-.23.03s-.15.05-.22.08a1.1 1.1 0 0 0-.38.28a.1.1 0 0 0-.03.03c-.01.02-.03.04-.04.05l-.66.87l-1.75 2.32l-.66.87l-.11.15l-.16.2q-.66.81-1.5 1.44a8.35 8.35 0 0 1-4.86 1.64h-.09c-.33 0-.66-.02-1.01-.07q-.165-.022-.338-.055l-.192-.035c-.08-.02-.17-.04-.26-.06a3 3 0 0 1-.26-.07a7.3 7.3 0 0 1-1.82-.77l.82-1.26c.19.11.38.21.58.3c.29.13.55.22.81.29h.02c.07.02.12.03.17.04h.02l.05.01q.076.023.145.035l.025.005l.05.01c.13.03.26.05.36.06h.04c.24.03.5.05.78.05h.07c.31 0 .59-.02.85-.06a6.8 6.8 0 0 0 3.12-1.28c.45-.34.86-.74 1.22-1.18l.15-.18l.1-.13l.66-.87l1.75-2.32l.66-.87l.04-.05l.02-.02c.02-.03.05-.06.07-.08l.04-.05c.25-.27.54-.48.86-.62c.15-.07.31-.12.47-.16h.02c.16-.04.33-.06.51-.07z\"/></g>",
 "castle": "<g fill=\"none\"><path fill=\"#f8312f\" d=\"M18.73 8.235h-5.42c-.3 0-.5-.32-.36-.59l2.71-5.42a.4.4 0 0 1 .72 0l2.71 5.42c.14.27-.06.59-.36.59M12.348 20H3.652c-.485 0-.802-.417-.58-.773l4.348-8.934c.242-.39.918-.39 1.16 0l4.348 8.934c.221.356-.095.773-.58.773m7.304 0h8.696c.485 0 .802-.417.58-.773l-4.348-8.934c-.242-.39-.918-.39-1.16 0l-4.348 8.934c-.221.356.095.773.58.773\"/><path fill=\"#998ea4\" d=\"M19.391 7h-.447a.6.6 0 0 0-.609.605a.606.606 0 0 1-.609.624h-.285a.6.6 0 0 1-.609-.605a.606.606 0 0 0-.609-.624h-.447a.6.6 0 0 0-.608.605a.606.606 0 0 1-.61.624h-.285a.6.6 0 0 1-.608-.605a.606.606 0 0 0-.61-.624h-.446a.616.616 0 0 0-.609.614v3.811c0 .336.167.575.5.575h.5c-.504 0-1 0-1 1v11h8V13c0-1-.496-1-1-1h.5c.333 0 .5-.239.5-.575V7.614A.6.6 0 0 0 19.39 7\"/><path fill=\"#b4acbc\" d=\"M30 19.198v.39L29.99 30H18.957l-2.99-1.697L12.977 30H2V18.599c0-.333.31-.599.66-.599h.47c.35 0 .63.266.63.599s.28.599.63.599h.289c.35 0 .63-.267.63-.6s.28-.598.63-.598h.46c.35 0 .63.266.63.599s.28.599.629.599h.3c.35 0 .63-.267.63-.6s.28-.598.63-.598h.47c.35 0 .629.266.629.599s.28.599.63.599h.31c.35 0 .63-.267.63-.6s.28-.598.63-.598h.46c.349 0 .629.266.629.599s.28.599.63.599h.29c.35 0 .63-.267.63-.6s.28-.598.63-.598h.499c.35 0 .63.266.63.599s.28.599.63.599h.29c.35 0 .63-.267.63-.6s.279-.598.629-.598h.46c.35 0 .63.266.63.599s.28.599.63.599h.29c.35 0 .629-.267.629-.6s.28-.598.63-.598h.47c.35 0 .63.266.63.599s.28.599.63.599h.289c.35 0 .63-.267.63-.6s.28-.598.63-.598h.46c.35 0 .63.266.63.599s.28.599.629.599h.29c.35 0 .63-.267.63-.6s.28-.598.63-.598h.46c.35 0 .629.266.629.599z\"/><path fill=\"#5235a6\" d=\"M15 14h2v-1c0-.557-.456-1-1-1c-.557 0-1 .456-1 1zm-2 16h5.99v-3.23c0-1.781-1.33-2.77-2.99-2.77c-1.65 0-3 .979-3 2.77z\"/><path fill=\"#26c9fc\" d=\"M7.5 7.306V9.19c0 .215.212.361.414.293l2.35-1.117a.125.125 0 0 0 0-.226l-2.36-1.127a.312.312 0 0 0-.404.293m16 0V9.19c0 .215.212.361.414.293l2.35-1.117a.125.125 0 0 0 0-.226l-2.36-1.127a.312.312 0 0 0-.404.293\"/></g>",
 "video-game": "<g fill=\"none\"><path fill=\"#000\" d=\"m4.434 14.79l9.13-4.67L11.634 8c-7.2 0-7.2 6.79-7.2 6.79m22.696 0L18 10.12L19.93 8c7.2 0 7.2 6.79 7.2 6.79\"/><path fill=\"#604f9e\" d=\"M27.178 12.511C26.668 10.371 24.82 9 22.601 9H9.369c-2.209 0-4.067 1.371-4.577 3.511c0 0-3.638 11.655-2.609 15.208c.33 1.142 1.41 1.807 2.2 2.16a1.44 1.44 0 0 0 1.488-.207s4.632-3.966 5.002-4.246s.82-.426 1.28-.426h7.695c.46 0 .91.156 1.279.426l5.012 4.246c.42.343 1.126.367 1.489.207c.78-.342 1.859-1.018 2.199-2.16c.999-3.553-2.649-15.208-2.649-15.208\"/><path fill=\"#fcd53f\" d=\"M22.714 13.59a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><path fill=\"#86d72f\" d=\"M22.714 18.11a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><path fill=\"#00a6ed\" d=\"M20.454 15.85a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><path fill=\"#f8312f\" d=\"M24.974 15.85a1 1 0 1 0 0-2a1 1 0 0 0 0 2\"/><path fill=\"#a4aeeb\" d=\"M9.674 17.04a2.15 2.15 0 1 0 0-4.3a2.15 2.15 0 0 0 0 4.3m10 5.82a2.15 2.15 0 1 0 0-4.3a2.15 2.15 0 0 0 0 4.3m-5.38-2.8h.4c.28 0 .55.19.58.47c.07.36-.21.68-.56.68h-.43a.58.58 0 0 0-.58.58v.43c0 .35-.32.63-.68.56c-.28-.05-.47-.32-.47-.6v-.4a.58.58 0 0 0-.58-.58h-.43c-.35 0-.63-.32-.56-.68c.05-.28.32-.47.6-.47h.4c.32 0 .58-.26.58-.58v-.43c0-.35.32-.63.68-.56c.28.05.47.32.47.6v.4c0 .32.26.58.58.58\"/></g>",
 "ringed-planet": "<g fill=\"none\"><path fill=\"#ff944c\" d=\"M25.054 16.005a9.027 9.027 0 0 1-10.632 8.885C12.794 23.32 11 22.5 9.17 21.875a9 9 0 0 1-2.143-6.566c1.618-3.006 5.046-6.894 8.176-8.294q.408-.037.825-.037c2.077 0 3.99.701 5.515 1.88c.637 1.589 2.11 4.309 3.365 5.512q.146.796.147 1.635\"/><path fill=\"#fbb8ab\" d=\"M11.957 11.909c-1.8 1.921-3.773 2.959-4.93 3.386a9.03 9.03 0 0 1 8.168-8.28c-.252.869-.94 2.442-3.238 4.894m8.638 8.386c1.904-2.145 3.278-4.157 4.302-5.975a9.03 9.03 0 0 0-3.36-5.466c-.637 1.541-2.353 4.264-5.512 7.486c-2.497 2.547-4.798 4.297-6.87 5.52a9.02 9.02 0 0 0 5.295 3.035c2.355-1.312 4.615-2.877 6.145-4.6\"/><path fill=\"#fcd53f\" d=\"M27.231 4.88c-.453-.527-1.06-.703-1.584-.718c-.496-.015-.99.109-1.425.264c-.875.312-1.86.883-2.811 1.522a37 37 0 0 0-2.198 1.608a9 9 0 0 1 2.452 1.398c.402-.299.803-.585 1.194-.847c.898-.602 1.67-1.03 2.237-1.233l.066-.023c-.027.11-.07.247-.137.42c-.28.72-.84 1.66-1.633 2.754c-1.57 2.169-3.85 4.669-5.909 6.752c-1.996 2.02-4.713 4.43-7.096 6.17c-1.199.875-2.26 1.542-3.074 1.915q-.26.119-.452.185c.125-.34.362-.794.725-1.367c.392-.622.876-1.299 1.402-2.023a9 9 0 0 1-1.414-2.478q-.216.3-.438.603l-.07.098c-.587.805-1.188 1.635-1.679 2.411c-.477.755-.924 1.573-1.119 2.35c-.2.801-.194 1.89.737 2.654c.59.484 1.298.504 1.803.435c.523-.07 1.068-.266 1.588-.504c1.049-.48 2.275-1.267 3.524-2.18c2.515-1.837 5.337-4.341 7.413-6.441c2.092-2.118 4.48-4.728 6.166-7.055c.835-1.155 1.55-2.308 1.95-3.338c.354-.914.677-2.29-.218-3.333M6.758 25.451v.012z\"/></g>",
 "crescent-moon": "<g fill=\"none\"><path fill=\"#fcd53f\" d=\"M23.41 5.632c.5 2.04.56 4.26.02 6.56c-1.26 5.33-5.64 9.51-11.02 10.48c-2.91.53-5.68.13-8.09-.92c-.56-.25-1.09.39-.8.93c2.65 4.88 8.11 8 14.22 7.19c6.23-.83 11.22-5.91 11.97-12.15c.6-5.18-1.6-9.86-5.28-12.75c-.47-.36-1.16.08-1.02.66\"/><path fill=\"#f9c23c\" d=\"M27.87 12.562a1.57 1.57 0 1 1-3.14 0a1.57 1.57 0 0 1 3.14 0m-12.92 12.88a1.57 1.57 0 1 1-3.14 0a1.57 1.57 0 0 1 3.14 0m11.85-6.47a.99.99 0 1 0 0-1.98a.99.99 0 0 0 0 1.98m-2 3.01a3 3 0 1 1-6 0a3 3 0 0 1 6 0\"/></g>",
 "artist-palette": "<g fill=\"none\"><path fill=\"#fbb8ab\" d=\"M21.993 5.854c-6.707-3.42-14.656-2.1-18.279 3.883S2.398 23.68 8.87 27.517c3.18 1.886 8.312 3.811 10.398 1.244c2.044-2.516-.972-4.11-.268-5.502c1.133-2.24 6.2.699 9.515-2.922c3.734-4.082.009-11.151-6.522-14.483M24 19c-1.745 0-3-1.273-3-3s1.255-3 3-3s3 1.273 3 3s-1.255 3-3 3\"/><path fill=\"#8d65c5\" d=\"M14.25 11a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 0 0 0 4.5\"/><path fill=\"#f70a8d\" d=\"M8.25 15a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 0 0 0 4.5\"/><path fill=\"#00d26a\" d=\"M8.25 22a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 0 0 0 4.5\"/><path fill=\"#3f5fff\" d=\"M13.75 26.5a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 0 0 0 4.5\"/></g>",
 "classical-building": "<g fill=\"none\"><path fill=\"#212121\" d=\"M24.023 11.99H8.003v15.99h16.02z\"/><path fill=\"#9b9b9b\" d=\"m3.363 10.24l11.96-6.74c.42-.24.94-.24 1.36 0l11.96 6.74c.36.21.22.76-.2.76h-.45v1.36c0 .35-.28.63-.63.63h-22.7c-.35 0-.63-.28-.63-.63V11h-.47c-.42 0-.56-.56-.2-.76m-.34 19.73h25.95V27.6c0-.35-.28-.63-.63-.63H3.653c-.35 0-.63.28-.63.63zm8.64-16.01h2.99v12.1h-2.99zM6 14h3v12H6zm14.313-.04h-2.99v12.1h2.99zm2.67 0h2.99v12.1h-2.99z\"/><path fill=\"#d3d3d3\" d=\"m16.253 3.06l12.52 7.11c.23.12.3.4.17.62c-.08.14-.24.22-.4.22c-.08 0-.17-.02-.24-.06L16.233 4.1a.47.47 0 0 0-.46 0l-12.07 6.85q-.12.06-.24.06c-.16 0-.31-.08-.4-.22a.45.45 0 0 1 .17-.62l12.52-7.11a.54.54 0 0 1 .5 0m-6.25 9.93h-4.99v.19c0 .45.36.81.81.81h3.37c.45 0 .81-.36.81-.81zm5.65 0h-4.99v.19c0 .45.36.81.81.81h3.37c.45 0 .81-.36.81-.81zm.68 0h4.99v.19c0 .45-.36.81-.81.81h-3.37c-.45 0-.81-.36-.81-.81zm10.65 0h-4.99v.19c0 .45.36.81.81.81h3.37c.45 0 .81-.36.81-.81zm-.01 13.99h-4.99v-.19c0-.45.36-.81.81-.81h3.37c.45 0 .81.36.81.81zm-10.64 0h4.99v-.19c0-.45-.36-.81-.81-.81h-3.37c-.45 0-.81.36-.81.81zm-.68 0h-4.99v-.19c0-.45.36-.81.81-.81h3.37c.45 0 .81.36.81.81zm-10.65 0h4.99v-.19c0-.45-.36-.81-.81-.81h-3.37c-.45 0-.81.36-.81.81z\"/></g>",
 "framed-picture": "<g fill=\"none\"><path fill=\"#d3883e\" d=\"m2 2l14 3l14-3v28l-14-3l-14 3z\"/><path fill=\"#f3ad61\" d=\"M30 2H2l14 14z\"/><path fill=\"#b97028\" d=\"M30 30H2l14-14z\"/><path fill=\"#aeddff\" d=\"M5 5h22v4.164L18 22L5 19v-3l1.5-3L5 10z\"/><path fill=\"#fff\" d=\"M24.667 10.114A3 3 0 0 1 27 9v6a3 3 0 0 1-2.009-.772a3 3 0 1 1-2.73-3.217a2 2 0 0 1 2.406-.897M5 16v-6c.981 0 1.853.471 2.4 1.2A1 1 0 0 1 9 12a2 2 0 1 1 0 4z\"/><path fill=\"#14a085\" d=\"M8 17.5L5 19v8h22V12c-1.5 0-2.5.5-4 2l-4.5 4.5c-1 1-1.5 1.5-2.5 1l-4-2c-1.6-.8-3.167-.5-4 0\"/><path fill=\"#96c34a\" d=\"M27 26.812V27H5v-.189c2.564-2.579 6.538-4.311 11-4.311s8.436 1.732 11 4.311\"/><path fill=\"#ff822d\" d=\"M19.056 10.185a.75.75 0 0 0 0-1.37a.75.75 0 0 0-.685-1.186a.75.75 0 0 0-1.186-.685a.75.75 0 0 0-1.37 0a.75.75 0 0 0-1.186.685a.75.75 0 0 0-.685 1.186a.75.75 0 0 0 0 1.37a.75.75 0 0 0 .685 1.186a.75.75 0 0 0 1.186.685a.75.75 0 0 0 1.37 0a.75.75 0 0 0 1.186-.685a.75.75 0 0 0 .685-1.186\"/><path fill=\"#f9c23c\" d=\"M18.705 9.5a2.205 2.205 0 1 1-4.41 0a2.205 2.205 0 0 1 4.41 0\"/></g>",
 "pencil": "<g fill=\"none\"><path fill=\"#ff822d\" d=\"m16.635 7.585l4.51 2.535l2.561 4.537L9.37 28.993l-4.862-2.57l-2.21-4.5z\"/><path fill=\"#ffce7c\" d=\"m1.39 28.065l.582 1.312l1.255.525l6.13-.925l-7.042-7.042z\"/><path fill=\"#402a32\" d=\"m1.063 30.229l.326-2.164l1.838 1.837z\"/><path fill=\"#f92f60\" d=\"M22.276 1.944a2 2 0 0 1 2.829 0l4.242 4.243a2 2 0 0 1 0 2.828l-3.535 3.536l-4.527-2.264L18.74 5.48z\"/><path fill=\"#d3d3d3\" d=\"m18.74 5.48l7.072 7.071l-2.122 2.121l-7.07-7.07z\"/></g>",
 "camera": "<g fill=\"none\"><path fill=\"#d3d3d3\" d=\"M5.5 11a.5.5 0 0 0-.5.5V13h4v-1.5a.5.5 0 0 0-.5-.5zm16 0a.5.5 0 0 0-.5.5V13h6v-1.5a.5.5 0 0 0-.5-.5z\"/><path fill=\"#e6e6e6\" d=\"M2 14a2 2 0 0 1 2-2h24a2 2 0 0 1 2 2v2.5L28 22l2 5.5v.5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-.5L3.5 22L2 16.5z\"/><path fill=\"#533566\" d=\"M2 16.5a.5.5 0 0 1 .5-.5h27a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-27a.5.5 0 0 1-.5-.5z\"/><path fill=\"#321b41\" d=\"M22 22a6 6 0 1 1-12 0a6 6 0 0 1 12 0\"/><path fill=\"#9b9b9b\" d=\"M16 27a5 5 0 1 0 0-10a5 5 0 0 0 0 10m0 2a7 7 0 1 1 0-14a7 7 0 0 1 0 14\"/><path fill=\"#433b6b\" d=\"M18.5 22a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0\"/><path fill=\"#fff\" d=\"M19.083 19.875c.414.717.362 1.523-.116 1.799c-.479.276-1.202-.082-1.616-.799s-.363-1.523.116-1.8c.478-.275 1.201.082 1.616.8\"/></g>",
 "cherry-blossom": "<g fill=\"none\"><path fill=\"#ff6dc6\" d=\"M26.23 19.766c2.47-.8 3.96-3.19 3.76-5.68a.53.53 0 0 0-.43-.47s-.89-.19-1.09-.23c-.1-.02-.14-.15-.08-.22c.13-.14.75-.84.75-.84c.16-.17.19-.44.07-.64c-1.29-2.13-3.9-3.19-6.38-2.38c-.71.23-1.33.65-1.87 1.18c.34-.68.54-1.39.54-2.14c0-2.6-1.81-4.76-4.24-5.33a.56.56 0 0 0-.59.26s-.46.79-.56.97c-.05.09-.19.08-.23.01c-.1-.17-.56-.98-.56-.98c-.12-.2-.36-.32-.58-.26c-2.42.56-4.24 2.72-4.24 5.32c0 .75.21 1.46.54 2.14c-.54-.53-1.15-.94-1.86-1.17c-2.48-.81-5.09.25-6.38 2.38c-.12.2-.09.46.07.64c0 0 .61.68.75.83c.07.07.02.21-.07.23l-1.1.23c-.23.05-.41.24-.43.47a5.48 5.48 0 0 0 3.76 5.68c.72.23 1.46.26 2.22.14c-.68.35-1.28.81-1.72 1.42c-1.53 2.1-1.33 4.91.3 6.8c.15.18.41.23.63.13c0 0 .83-.37 1.02-.46c.09-.04.2.04.19.13l-.12 1.12c-.02.23.1.47.32.56c2.3.96 5.03.28 6.56-1.82c.44-.61.69-1.3.82-2.05c.13.75.38 1.45.82 2.05c1.53 2.1 4.26 2.78 6.56 1.82c.22-.09.34-.32.32-.56c0 0-.1-.91-.12-1.11c-.01-.1.1-.18.19-.14l1.03.46c.21.1.48.05.63-.13c1.63-1.89 1.83-4.7.3-6.8c-.44-.61-1.04-1.06-1.72-1.42c.76.12 1.5.09 2.22-.14\"/><path fill=\"#fff\" d=\"M16.51 13.252a1 1 0 1 0-1 0v1.284a2.47 2.47 0 0 0-1.648 1.198l-1.224-.397a1 1 0 1 0-.309.951l1.225.397q-.014.134-.014.27c0 .64.243 1.224.643 1.663l-.758 1.043a1 1 0 1 0 .809.588l.757-1.043a2.46 2.46 0 0 0 2.033.002l.752 1.04a1 1 0 1 0 .81-.587l-.753-1.04a2.46 2.46 0 0 0 .632-1.937l1.215-.395a1 1 0 1 0-.31-.951l-1.214.394a2.47 2.47 0 0 0-1.646-1.196z\"/></g>",
 "crossed-swords": "<g fill=\"none\"><path fill=\"#9b9b9b\" d=\"M29.85 2.15c.09.09.15.21.15.35v3.11c0 .25-.1.49-.28.66l-9.854 9.75l-.373 1.537l-1.56.376L20.5 19.5l1.57 2.57l-2.28 1.53l-3.793-3.752l-4.167 4.122l-1.9-1.9L19 11zm-27.7 0L9 7.5l5.066 6.566L13.5 15.5l-1.37.523L2.28 6.28A.95.95 0 0 1 2 5.61V2.5c0-.14.06-.26.15-.35\"/><path fill=\"#d3d3d3\" d=\"M29.855 2.145A.5.5 0 0 0 29.5 2h-3.11c-.25 0-.49.1-.67.28l-9.717 9.827L6.28 2.28A.95.95 0 0 0 5.61 2H2.5a.5.5 0 0 0-.355.145l11.92 11.92L8.03 20.17l1.9 1.9zM22.07 22.07l-4.137-4.138l1.937-1.916l4.11 4.154z\"/><path fill=\"#321b41\" d=\"m3.66 26.44l1.9 1.9l5.32-5.32l-1.9-1.9zm24.68 0l-1.9 1.9l-5.32-5.32l1.9-1.9z\"/><path fill=\"#635994\" d=\"m2.4 27.71l1.9 1.9c.52.52 1.37.52 1.9 0s.53-1.37 0-1.9l-1.9-1.9c-.52-.53-1.37-.53-1.9 0c-.53.52-.53 1.37 0 1.9m27.2 0l-1.9 1.9c-.52.52-1.37.52-1.9 0s-.53-1.37 0-1.9l1.9-1.9c.52-.53 1.37-.53 1.9 0c.53.52.53 1.37 0 1.9\"/><path fill=\"#533566\" d=\"M22.97 17.63c-.06-.2.09-.4.3-.4h2.12c.15 0 .28.1.31.25c.43 2.26-.27 4.62-1.93 6.28a7 7 0 0 1-6.28 1.93a.32.32 0 0 1-.25-.31v-2.12c0-.21.2-.36.4-.3c1.49.43 3.12.01 4.23-1.1a4.33 4.33 0 0 0 1.1-4.23m-13.94.01a4.312 4.312 0 0 0 5.25 5.35c.2-.05.4.09.4.3v2.11c0 .15-.11.28-.26.31c-2.23.4-4.55-.3-6.19-1.94a7 7 0 0 1-1.93-6.28c.03-.14.16-.25.31-.25h2.12c.21 0 .36.2.3.4\"/></g>",
 "crown": "<g fill=\"none\"><path fill=\"#00a6ed\" fill-rule=\"evenodd\" d=\"M6.94 23.5a1.58 1.58 0 1 1-3.16 0a1.58 1.58 0 0 1 3.16 0m21.26 0a1.58 1.58 0 1 1-3.16 0a1.58 1.58 0 0 1 3.16 0\" clip-rule=\"evenodd\"/><path fill=\"#e19747\" fill-rule=\"evenodd\" d=\"m10.25 13.27l3.18 4.27l-6.59.76l2.12-4.89c-.51-.2-.87-.7-.87-1.28c0-.76.62-1.38 1.38-1.38a1.383 1.383 0 0 1 .78 2.52m12.76.14l2.12 4.89l-6.59-.76l3.18-4.27c-.36-.25-.6-.67-.6-1.14c0-.76.62-1.38 1.38-1.38s1.38.62 1.38 1.38c0 .58-.36 1.08-.87 1.28\" clip-rule=\"evenodd\"/><path fill=\"#ffb02e\" d=\"M29.98 13.09c0-.76-.62-1.38-1.38-1.38s-1.38.62-1.38 1.38c0 .28.09.55.23.76c-.22 0-.44.05-.65.19l-3.93 2.54c-.52.33-1.2.21-1.57-.29l-4.37-5.93a.7.7 0 0 0-.11-.13a1.721 1.721 0 1 0-1.66 0c-.04.04-.08.08-.11.13l-4.37 5.93c-.36.5-1.05.62-1.57.29l-3.93-2.54c-.21-.14-.43-.19-.65-.19c.15-.22.23-.48.23-.76c0-.76-.62-1.38-1.38-1.38S2 12.33 2 13.09s.62 1.38 1.38 1.38c.05 0 .1 0 .14-.01c-.13.23-.18.5-.12.79L6 28.22c.19.93 1.01 1.6 1.96 1.6h16.06c.95 0 1.77-.67 1.96-1.6l2.6-12.97c.06-.29 0-.57-.12-.79c.05 0 .1.01.14.01c.76 0 1.38-.62 1.38-1.38\"/><path fill=\"#00a6ed\" d=\"M15.99 26a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5\"/><path fill=\"#f8312f\" fill-rule=\"evenodd\" d=\"M11 23.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0m13 0a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0\" clip-rule=\"evenodd\"/></g>",
 "sparkles": "<path fill=\"#f9c23c\" d=\"M10.52 7.052a1.17 1.17 0 0 1-.639-.636L8.93 4.257c-.178-.343-.69-.343-.858 0l-.952 2.16a1.28 1.28 0 0 1-.638.635l-1.214.524a.462.462 0 0 0 0 .838l1.214.524c.293.121.523.353.638.636l.952 2.169c.178.343.69.343.858 0l.952-2.17c.126-.282.356-.504.638-.635l1.214-.524a.462.462 0 0 0 0-.838zm15.054 6.503a3.73 3.73 0 0 1-1.922-1.977L20.79 4.81a1.432 1.432 0 0 0-2.58 0l-2.863 6.768a3.8 3.8 0 0 1-1.921 1.977l-3.622 1.64c-1.072.53-1.072 2.08 0 2.61l3.622 1.64a3.74 3.74 0 0 1 1.922 1.977l2.862 6.768a1.432 1.432 0 0 0 2.58 0l2.863-6.768a3.8 3.8 0 0 1 1.921-1.977l3.622-1.64c1.072-.53 1.072-2.08 0-2.61zM8.281 20.33c.16.392.454.696.822.872l1.55.725a.646.646 0 0 1 0 1.146l-1.55.725c-.368.176-.661.49-.822.872l-1.228 2.977a.61.61 0 0 1-1.106 0L4.72 24.67a1.66 1.66 0 0 0-.822-.872l-1.55-.725a.646.646 0 0 1 0-1.146l1.55-.725c.368-.176.661-.49.822-.872l1.228-2.977a.61.61 0 0 1 1.106 0z\"/>"
};

// ---- Box No. 2 (Dec 2026) -------------------------------------------------
// New items for box No. 2. `bandGenres` is what the wildcard's belly band shows.
items.pg.ext = "paulgraham.com";
Object.assign(items, {
  bush: { title: "As We May Think", author: "Vannevar Bush", fmt: { en: "Essay", ro: "Eseu" }, time: "40 min", bg: "#333331", fg: "#F3E6D0", shape: "h",
    url: "https://www.theatlantic.com/magazine/archive/1945/07/as-we-may-think/303881/", act: "read", ext: "The Atlantic",
    blurb: { en: "A 1945 essay imagining the “memex”, a desk that stores and links everything you read. It foresaw hypertext and the web.", ro: "Un eseu din 1945 care își imaginează „memex”-ul, un birou care păstrează și leagă tot ce citești. A anticipat hipertextul și internetul." },
    why: { en: "The web, designed on paper 50 years early.", ro: "Internetul, proiectat pe hârtie cu 50 de ani mai devreme." } },
  morris: { title: "The Beauty of Life", author: "William Morris", fmt: { en: "Lecture", ro: "Prelegere" }, time: "50 min", bg: "#D9B45F", fg: "#171615", shape: "s",
    url: "https://www.gutenberg.org/ebooks/3773", act: "read", ext: "Gutenberg",
    blurb: { en: "An 1880 lecture by the designer of the Arts and Crafts movement: “Have nothing in your houses that you do not know to be useful, or believe to be beautiful.”", ro: "O prelegere din 1880 a designerului mișcării Arts and Crafts despre lucrurile utile și frumoase din jurul nostru." },
    why: { en: "Where “useful or beautiful” comes from.", ro: "De unde vine „util sau frumos”." } },
  verne: { title: "Around the World in Eighty Days", author: "Jules Verne", fmt: { en: "Book", ro: "Carte" }, time: "4 h 30 min", bg: "#26364F", fg: "#F3E6D0", shape: "c", text: "verne",
    bandGenres: { en: "Adventure · Travel", ro: "Aventură · Călătorie" },
    blurb: { en: "Phileas Fogg bets his fortune that he can circle the globe in 80 days, on a timetable down to the minute.", ro: "Phileas Fogg își pariază averea că poate înconjura globul în 80 de zile, după un orar calculat la minut." },
    why: { en: "Outside your shelf: a startup plan, run on trains and steamships.", ro: "Din afara raftului tău: un plan de startup, pe trenuri și vapoare." } },
  generalmagic: { film: true, title: "General Magic", by: "Sarah Kerruish & Matt Maude", year: "2018", genre: { en: "Documentary", ro: "Documentar" }, runtime: "1 h 33 min",
    blurb: { en: "The 1990s startup that designed the smartphone fifteen years too early, and the people who went on to build it for real.", ro: "Startupul din anii ’90 care a proiectat smartphone-ul cu 15 ani prea devreme și oamenii care l-au construit apoi cu adevărat." },
    why: { en: "Being right too early, told from the inside.", ro: "Să ai dreptate prea devreme, povestit din interior." } },
});


// ---- Box No. 2 picks (all open inside the box: Standard Ebooks texts or embedded video) ----
const T = (title, author, fmt, time, bg, fg, shape, text, blurb, why, extra) => Object.assign({ title, author, fmt, time, bg, fg, shape, text, blurb: { en: blurb }, why: { en: why } }, extra || {});
const F = (title, by, year, genre, runtime, blurb, why, extra) => Object.assign({ film: true, title, by, year, genre, runtime, blurb: { en: blurb }, why: { en: why } }, extra || {});
const E = (en, ro) => ({ en, ro });
Object.assign(items, {
  // Rümeysa
  machinestops: T("The Machine Stops", "E. M. Forster", E("Novella", "Nuvelă"), "55 min", "#333331", "#F3E6D0", "h", "machinestops",
    "Everyone lives alone underground, talking through screens to a Machine that meets every need. Then it starts to fail. Written in 1909.",
    "The internet and its outage, imagined 80 years early."),
  doorwall: T("The Door in the Wall", "H. G. Wells", E("Short story", "Povestire"), "30 min", "#7E9C7A", "#171615", "a", "doorwall",
    "A successful politician remembers a green door he found as a child, and the enchanted garden behind it. It keeps reappearing, always at the wrong moment.",
    "A hidden level you only find once."),
  pegana: T("The Gods of Pegana", "Lord Dunsany", E("Myths", "Mituri"), "1 h 5 min", "#2D4FA0", "#F3E6D0", "c", "pegana",
    "A whole invented pantheon in short, strange chapters: gods who make worlds, forget them and play games with them. Tolkien read it.",
    "Worldbuilding before fantasy had a name."),
  lookingglass: T("Through the Looking-Glass", "Lewis Carroll", E("Book", "Carte"), "2 h 5 min", "#F5C2B8", "#171615", "q", "lookingglass",
    "Alice steps through the mirror into a world laid out as a chessboard and plays her way from pawn to queen.",
    "Outside your shelf: a novel built like a game.", { bandGenres: E("Fantasy · Games", "Fantasy · Jocuri") }),
  // Ionuț
  ironclads: T("The Land Ironclads", "H. G. Wells", E("Short story", "Povestire"), "35 min", "#CDBB98", "#171615", "s", "ironclads",
    "Huge armoured machines roll across a battlefield and an army that trusted horses has no answer. Wells imagined the tank in 1903.",
    "Technology outpacing the people using it."),
  dynamos: T("The Lord of the Dynamos", "H. G. Wells", E("Short story", "Povestire"), "15 min", "#E85A2A", "#171615", "l", "dynamos",
    "A stoker in a London power station starts to worship the great dynamo he looks after, and the machine seems to want a sacrifice.",
    "Machine worship, fifteen minutes long."),
  threemen: T("Three Men in a Boat", "Jerome K. Jerome", E("Book", "Carte"), "4 h 50 min", "#BFE1DB", "#171615", "c", "threemen",
    "Three friends and a dog take a boat up the Thames for their health and get almost nothing right. Still very funny.",
    "Outside your shelf: a comic novel with no machines in it.", { bandGenres: E("Comedy · Travel", "Comedie · Călătorie") }),
  // Ming-Han
  franklin: T("Beginning Business in Philadelphia", "Benjamin Franklin", E("Book chapter", "Capitol de carte"), "25 min", "#D9B45F", "#171615", "q", "franklin",
    "Chapter VII of Franklin's autobiography: at 22 he opens his own printing house with a partner, finds customers and almost goes under.",
    "A founder's first year, told by the founder."),
  nowhere: T("News from Nowhere", "William Morris", E("Book chapters", "Capitole de carte"), "35 min", "#F3E6D0", "#171615", "a", "nowhere",
    "The designer of the Arts and Crafts movement wakes up in a future London where everything, from bridges to clothes, is made with care. Chapters I–III.",
    "A designer's whole city, redesigned."),
  // Nicole
  bluecross: T("The Blue Cross", "G. K. Chesterton", E("Short story", "Povestire"), "30 min", "#2D4FA0", "#F3E6D0", "s", "bluecross",
    "A French detective chases a master thief across London, following a trail of strange clues, and meets a small priest called Father Brown.",
    "A detective who solves crimes by understanding people."),
  telltale: T("The Tell-Tale Heart", "Edgar Allan Poe", E("Short story", "Povestire"), "10 min", "#333331", "#F3E6D0", "h", "telltale",
    "A murderer insists he is perfectly sane while telling you exactly how he did it.",
    "Ten minutes inside an unreliable mind."),
  shortness: T("On the Shortness of Life", "Seneca", E("Essay", "Eseu"), "45 min", "#CDBB98", "#171615", "l", "shortness",
    "Life isn't short, Seneca argues; we waste it. A letter from 49 AD on attention, busyness and time.",
    "Stoic psychology, still exact."),
  northanger: T("Northanger Abbey", "Jane Austen", E("Book", "Carte"), "5 h 35 min", "#F5C2B8", "#171615", "c", "northanger",
    "A young woman who has read too many gothic novels visits an old abbey and starts to suspect a crime.",
    "Outside your shelf: true crime as comedy.", { bandGenres: E("Comedy · Gothic", "Comedie · Gotic") }),
  // Iman
  lightprincess: T("The Light Princess", "George MacDonald", E("Fairy tale", "Basm"), "1 h 5 min", "#BFE1DB", "#171615", "c", "lightprincess",
    "A princess cursed to have no gravity floats through life laughing at everything, until she falls in love by a lake.",
    "A fairy tale about weight, in both senses."),
  goldenkey: T("The Golden Key", "George MacDonald", E("Fairy tale", "Basm"), "45 min", "#D9B45F", "#171615", "a", "goldenkey",
    "A boy finds a golden key at the end of a rainbow, and he and a girl set out across fairyland to find the lock it opens.",
    "The fairy tale Tolkien and Lewis grew up on."),
  onlove: T("On Love", "Kahlil Gibran", E("Prose poem", "Poem în proză"), "5 min", "#E85A2A", "#171615", "h", "onlove",
    "From The Prophet (1923): a short, much-quoted passage on what love gives and what it asks of you.",
    "Five minutes, read slowly."),
  secretgarden: T("The Secret Garden", "Frances Hodgson Burnett", E("Book", "Carte"), "5 h 50 min", "#7E9C7A", "#171615", "q", "secretgarden",
    "A lonely, angry girl finds a locked garden on her uncle's estate, and bringing it back to life changes everyone in the house.",
    "Outside your shelf: healing, told through a garden.", { bandGenres: E("Classic · Nature", "Clasic · Natură") }),
  // Alexandra
  whatisart: T("What Is Art?", "Leo Tolstoy", E("Book chapter", "Capitol de carte"), "10 min", "#F3E6D0", "#171615", "s", "whatisart",
    "Chapter V: Tolstoy throws out beauty as the definition of art and offers his own: art is passing on a feeling you have lived.",
    "A definition of art you'll want to argue with."),
  beagle: T("Tierra del Fuego", "Charles Darwin", E("Book chapter", "Capitol de carte"), "45 min", "#2D4FA0", "#F3E6D0", "c", "beagle",
    "Chapter X of The Voyage of the Beagle: Darwin meets the Fuegian people and records their lives, and his own assumptions, as he goes.",
    "Field notes, and what they reveal about the note-taker."),
  booktea: T("The Book of Tea", "Okakura Kakuzō", E("Book", "Carte"), "1 h 20 min", "#26364F", "#F3E6D0", "a", "booktea",
    "A 1906 essay explaining Japanese aesthetics to the West through the tea ceremony: the tea room, flowers, art masters and emptiness.",
    "Outside your shelf: architecture and art in one cup.", { bandGenres: E("Aesthetics · Japan", "Estetică · Japonia") }),
  // Emi
  liberty: T("Of the Liberty of Thought and Discussion", "John Stuart Mill", E("Book chapter", "Capitol de carte"), "1 h 10 min", "#E85A2A", "#171615", "l", "liberty",
    "Chapter II of On Liberty (1859): why silencing an opinion is wrong even when the opinion is false.",
    "The case for free speech, made properly."),
  meditations2: T("Meditations, Book II", "Marcus Aurelius", E("Book chapter", "Capitol de carte"), "10 min", "#CDBB98", "#171615", "s", "meditations2",
    "A Roman emperor's private notes to himself, written on campaign: how to meet difficult people and the shortness of a day.",
    "Philosophy written for one reader."),
  untolast: T("The Roots of Honour", "John Ruskin", E("Essay", "Eseu"), "25 min", "#333331", "#F3E6D0", "q", "untolast",
    "The first essay of Unto This Last (1860): an art critic attacks the economics of his day and asks what a fair day's work is worth.",
    "Where art criticism turns into politics."),
  candide: T("Candide", "Voltaire", E("Book", "Carte"), "2 h 20 min", "#F5D90A", "#171615", "c", "candide",
    "An optimist is thrown out of a castle and dragged through wars, earthquakes and shipwrecks, still insisting this is the best of all possible worlds.",
    "Outside your shelf: philosophy as a road trip.", { bandGenres: E("Satire · Adventure", "Satiră · Aventură") }),
  // Rareș
  valdemar: T("The Facts in the Case of M. Valdemar", "Edgar Allan Poe", E("Short story", "Povestire"), "15 min", "#7E9C7A", "#171615", "h", "valdemar",
    "A mesmerist hypnotises a dying man at the moment of death, to see what happens. Poe wrote it as a fake scientific report.",
    "Hypnosis, taken much too far."),
  efapkon: { title: "Satoshi Kon: Editing Space & Time", author: "Every Frame a Painting", fmt: E("Video essay", "Eseu video"), time: "8 min", bg: "#2D4FA0", fg: "#F3E6D0", shape: "c",
    url: "https://www.youtube.com/watch?v=oz49vQwSoTE", act: "watch", video: true, embed: "https://www.youtube-nocookie.com/embed/oz49vQwSoTE?autoplay=1&rel=0",
    blurb: E("How the anime director cut between dreams, memories and reality in a single match cut, and why live-action editors study him.", "Cum trecea regizorul de anime între vise, amintiri și realitate dintr-o singură tăietură."),
    why: E("Editing tricks you can steal for reels.", "Trucuri de montaj pe care le poți fura pentru reel-uri.") },
  treasure: T("Treasure Island", "Robert Louis Stevenson", E("Book", "Carte"), "4 h 55 min", "#26364F", "#F3E6D0", "s", "treasure",
    "A boy finds a pirate's map and sails with a crew that includes the charming, dangerous Long John Silver.",
    "Outside your shelf: the original treasure hunt.", { bandGenres: E("Adventure · Pirates", "Aventură · Pirați") }),
  // Mihaela (videos with Romanian subtitles, played in the box)
  joyhides: { title: "Unde se ascunde bucuria", author: "Ingrid Fetell Lee", fmt: E("TED talk · RO subtitles", "TED · subtitrat în română"), time: "14 min", bg: "#F5D90A", fg: "#171615", shape: "c",
    url: "https://www.ted.com/talks/ingrid_fetell_lee_where_joy_hides_and_how_to_find_it?language=ro", act: "watch", video: true,
    embed: "https://embed.ted.com/talks/lang/ro/ingrid_fetell_lee_where_joy_hides_and_how_to_find_it",
    blurb: E("A designer shows that joy has a look: round shapes, bright colours, abundance. And how to put more of it around you.", "O designeră arată că bucuria are o formă: rotunjimi, culori vii, abundență. Și cum să o aduci în jurul tău."),
    why: E("Psychology you can see.", "Psihologie pe care o poți vedea.") },
  boyd: { title: "Cum funcționează funcția executivă a creierului", author: "Sabine Doebel", fmt: E("TED talk · RO subtitles", "TED · subtitrat în română"), time: "9 min", bg: "#2D4FA0", fg: "#F3E6D0", shape: "s",
    url: "https://www.ted.com/talks/sabine_doebel_how_your_brain_s_executive_function_works_and_how_to_improve_it?language=ro", act: "watch", video: true,
    embed: "https://embed.ted.com/talks/lang/ro/sabine_doebel_how_your_brain_s_executive_function_works_and_how_to_improve_it",
    blurb: E("A developmental scientist on the brain skills behind focus, planning and self-control, and why practising them in real life matters more than brain-training games.", "O cercetătoare despre abilitățile creierului din spatele concentrării, planificării și autocontrolului, și de ce contează mai mult exersarea lor în viața reală decât jocurile de antrenament mental."),
    why: E("Learning how we learn.", "Cum învățăm să învățăm.") },
  whylaugh: { title: "De ce râdem", author: "Sophie Scott", fmt: E("TED talk · RO subtitles", "TED · subtitrat în română"), time: "17 min", bg: "#F5C2B8", fg: "#171615", shape: "q",
    url: "https://www.ted.com/talks/sophie_scott_why_we_laugh?language=ro", act: "watch", video: true,
    embed: "https://embed.ted.com/talks/lang/ro/sophie_scott_why_we_laugh",
    blurb: E("A neuroscientist and stand-up comic on what laughter is for. You are 30 times more likely to laugh with someone than alone.", "O neurocercetătoare și actriță de stand-up despre la ce folosește râsul. Râzi de 30 de ori mai des cu cineva decât singur."),
    why: E("Humour, studied seriously.", "Umorul, luat în serios.") },
  // Films for box No. 2 (watchlist, like box No. 1)
  arrival: F("Arrival", "Denis Villeneuve", "2016", E("Sci-fi", "SF"), "1 h 56 min", "A linguist is asked to talk to aliens who see time differently. Based on Ted Chiang's story.", "Language as a puzzle with the whole world at stake."),
  exmachina: F("Ex Machina", "Alex Garland", "2014", E("Sci-fi", "SF"), "1 h 48 min", "A programmer is invited to test whether a humanoid robot is truly conscious, and becomes the one being tested.", "The Turing test as a thriller."),
  zodiac: F("Zodiac", "David Fincher", "2007", E("Crime", "Crimă"), "2 h 37 min", "A cartoonist becomes obsessed with an unsolved string of murders in 1970s San Francisco.", "True crime about obsession itself."),
  eternal: F("Eternal Sunshine of the Spotless Mind", "Michel Gondry", "2004", E("Romance", "Romantic"), "1 h 48 min", "After a breakup, a man has his memories of the relationship erased, and changes his mind halfway through.", "Romance told through memory."),
  myarchitect: F("My Architect", "Nathaniel Kahn", "2003", E("Documentary", "Documentar"), "1 h 56 min", "The son of architect Louis Kahn travels to his father's buildings to understand the man he barely knew.", "Buildings as a family portrait."),
  livesofothers: F("The Lives of Others", "Florian Henckel von Donnersmarck", "2006", E("Drama", "Dramă"), "2 h 17 min", "A Stasi officer spying on a playwright in 1984 East Berlin is slowly changed by the art he overhears.", "What art can do to a surveillance state."),
  socialnetwork: F("The Social Network", "David Fincher", "2010", E("Drama", "Dramă"), "2 h", "The founding of Facebook, told through two lawsuits. It won the Oscar for editing.", "A startup story cut like a thriller."),
  schoolofrock: { film: true, title: "School of Rock", by: "Richard Linklater", year: "2003", genre: E("Comedy", "Comedie"), runtime: "1 h 49 min",
    blurb: E("A failed rock musician pretends to be a substitute teacher and turns a strict private-school class into a band.", "Un rocker ratat se dă drept profesor suplinitor și transformă o clasă de elevi cuminți într-o trupă."),
    why: E("Teaching, and laughing, at full volume.", "Educație și umor, la volum maxim.") },
});
items.generalmagic.why = { en: "Being right too early, told from the inside." };
items.powers = Object.assign({}, items.powers, { bandGenres: { en: "Science · Film", ro: "Știință · Film" } });

// Each tester's boxes, oldest first. Box No. 1 is the original top-level picks.
const BOX2 = {
  k7r2m: { picks: ["machinestops", "doorwall", "pegana"], wild: "lookingglass", film: "arrival", colour: "#5B4A8A", colourIn: "#4B3D71", hand: "#F7F4EE" },
  p4w9x: { picks: ["machinestops", "ironclads", "dynamos"], wild: "threemen", film: "exmachina", colour: "#2F6F73", colourIn: "#275B5E", hand: "#F7F4EE" },
  h3n8q: { picks: ["franklin", "ironclads", "nowhere"], wild: "verne", film: "generalmagic", colour: "#B5523B", colourIn: "#944330", hand: "#F7F4EE" },
  z6c1v: { picks: ["bluecross", "telltale", "shortness"], wild: "northanger", film: "zodiac", colour: "#8C2F39", colourIn: "#73272F", hand: "#F7F4EE" },
  m2t5j: { picks: ["lightprincess", "goldenkey", "onlove"], wild: "secretgarden", film: "eternal", colour: "#9DB7C9", colourIn: "#7398B2", hand: "#171615" },
  b9f4d: { picks: ["whatisart", "beagle", "nowhere"], wild: "booktea", film: "myarchitect", colour: "#2E4A36", colourIn: "#263D2C", hand: "#F7F4EE" },
  e5g7s: { picks: ["liberty", "meditations2", "untolast"], wild: "candide", film: "livesofothers", colour: "#C9A227", colourIn: "#A58520", hand: "#171615" },
  r8u3y: { picks: ["franklin", "valdemar", "efapkon"], wild: "treasure", film: "socialnetwork", colour: "#3E5C8A", colourIn: "#334B71", hand: "#F7F4EE" },
  a1x6w: { picks: ["joyhides", "boyd", "whylaugh"], wild: "powers", film: "schoolofrock", colour: "#E6A57E", colourIn: "#DC8048", hand: "#171615" },
};
const BOX1_DATE = { en: "30 Nov", ro: "30 nov." };
for (const [code, r] of Object.entries(readers)) {
  const b1 = { picks: r.picks, wild: r.wild, film: r.film, quote: r.quote, wildAsBook: r.wildAsBook, wildRibbon: r.wildRibbon, date: BOX1_DATE };
  r.boxes = BOX2[code] ? [b1, Object.assign({ wildBand: true }, BOX2[code])] : [b1];
}

t.en.yourBoxes = "Your boxes"; t.ro.yourBoxes = "Cutiile tale";
t.en.captionNoQuote = "3 picks, a wildcard, a film and your journal"; t.ro.captionNoQuote = "3 alegeri, o surpriză, un film și jurnalul tău";
t.en.prevBox = "Previous box"; t.ro.prevBox = "Cutia anterioară";
t.en.nextBox = "Next box"; t.ro.nextBox = "Cutia următoare";
const RP = { endpoint, items, shelves, readers, t, stickers };
const dest = process.argv[2];
if (dest) fs.writeFileSync(dest, "window.__RP=" + JSON.stringify(RP) + ";\n");
