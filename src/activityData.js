const BASE = import.meta.env.BASE_URL;

export const ACTIVITIES = [
  { title: "Massage de 15 minutes", type: "Bon" },
  { title: "Le jeu memory personnalisé", type: "Jeu" },
  { title: "Ce soir, l’entrecôte est pour moi", type: "Bon" },
  { title: "Roue de la fortune", type: "Jeu" },
  { title: "Soirée jeux, ton choix", type: "Bon" },
  { title: "Mots fléchés", type: "Jeu" },
  { title: "Notre premier rendez-vous", type: "Quiz" },
  { title: "Où est Badabada ?", type: "Jeu" },
  { title: "Devine le film en emojis", type: "Quiz" },
  { title: "Le pendu", type: "Jeu" },
  { title: "Je cuisine ce que tu veux", type: "Bon" },
  { title: "Les sept différences", type: "Jeu" },
  { title: "Une semaine sans vaisselle", type: "Bon" },
  { title: "Sudoku intermédiaire", type: "Jeu" },
  { title: "Soirée resto, ton choix", type: "Bon" },
  { title: "Glisse le cadeau jusqu’au sapin", type: "Jeu" },
  { title: "Vrai ou faux ?", type: "Quiz" },
  { title: "Puzzle d’une photo de nous", type: "Jeu" },
  { title: "Le Simon des cadeaux", type: "Jeu" },
  { title: "Photo floue : à toi de deviner", type: "Jeu" },
  { title: "Un deuxième massage, 15 minutes", type: "Bon" },
  { title: "Notre frise du temps", type: "Jeu" },
  { title: "Qui est le plus susceptible de…", type: "Quiz" },
  { title: "Un dernier petit mot", type: "Final" },
];

export const FIRST_DATE_ANSWER = "terrain de basket";

export const SUSCEPTIBLE_QUESTIONS = [
  "Qui va rire au mauvais moment ?",
  "Qui va proposer un resto à la dernière minute ?",
  "Qui va s’endormir devant le film ?",
  "Qui va gagner au jeu de société ?",
  "Qui va piquer le dernier morceau ?",
];

export const EMOJI_QUESTIONS = [
  {
    clue: "🏀 + 💕",
    question: "Notre premier rendez-vous, c’était où ?",
    choices: ["Au cinéma", "Sur un terrain de basket", "Dans un café"],
    answer: 1,
  },
  {
    clue: "✈️ + 🇩🇪",
    question: "Notre premier grand voyage, c’était où ?",
    choices: ["Berlin", "Vienne", "Rome"],
    answer: 0,
  },
  {
    clue: "☕ + 🇦🇹",
    question: "Où t’as pas goûté le fameux café ?",
    choices: ["Berlin", "Vienne", "Paris"],
    answer: 1,
  },
];

export const TRUE_FALSE_QUESTIONS = [
  {
    statement: "Le mur de Berlin est tombé en 1989.",
    answer: true,
    explain: "C’était dans la nuit du 9 novembre 1989.",
  },
  {
    statement: "Mozart est né à Vienne.",
    answer: false,
    explain: "Il est né à Salzbourg, il s’est installé à Vienne plus tard.",
  },
  {
    statement: "La Grande Muraille de Chine est visible à l’œil nu depuis la Lune.",
    answer: false,
    explain: "Même depuis l’orbite basse, elle est très difficile à repérer.",
  },
  {
    statement: "Une pieuvre a trois cœurs.",
    answer: true,
    explain: "Deux pour les branchies, un pour le reste du corps.",
  },
  {
    statement: "Napoléon était minuscule.",
    answer: false,
    explain: "Il mesurait environ 1,69 m, plutôt dans la moyenne de l’époque.",
  },
  {
    statement: "Berlin est plus grande que Paris en superficie.",
    answer: true,
    explain: "Environ 890 km² contre 105 km² pour Paris intra-muros.",
  },
  {
    statement: "Nous n’utilisons que 10 % de notre cerveau.",
    answer: false,
    explain: "C’est un mythe : on utilise tout le cerveau, à des moments différents.",
  },
  {
    statement: "La tour Eiffel peut grandir de plusieurs centimètres en été.",
    answer: true,
    explain: "Le métal se dilate avec la chaleur : jusqu’à une quinzaine de centimètres.",
  },
];

export const MEMORY_PHOTOS = Array.from({ length: 6 }, (_, index) => {
  const photoNumber = index + 1;
  const needsCrop = [2, 3, 6].includes(photoNumber);

  return {
    id: `photo-${photoNumber}`,
    label: `Photo ${photoNumber}`,
    src: `${BASE}photos/photo${photoNumber}.jpeg`,
    imageFit: needsCrop ? "cover" : "contain",
    imageZoom: needsCrop ? 1.35 : 1,
    imagePosition:
      photoNumber === 6
        ? "center 40%"
        : [2, 3].includes(photoNumber)
          ? "center bottom"
          : "center",
  };
});

export const BADABADA_SCENES = [
  {
    src: `${BASE}badabada-scene-1.png`,
    target: { x: 10, y: 85 },
  },
  {
    src: `${BASE}badabada-scene-2.png`,
    target: { x: 7.5, y: 89 },
  },
  {
    src: `${BASE}badabada-scene-3.png`,
    target: { x: 82, y: 49 },
  },
];

export const HANGMAN_WORDS = [
  {
    word: "BÛCHE",
    definition:
      "Gâteau roulé, souvent garni de crème et servi pendant les fêtes de fin d’année.",
  },
  {
    word: "PHOTOGRAPHIE",
    definition:
      "Technique qui permet de créer une image en enregistrant la lumière sur un support ou un capteur.",
  },
  {
    word: "SPHINX",
    definition:
      "Créature mythologique représentée avec un corps de lion et une tête humaine.",
  },
];

const EASY_SOLUTION = [
  "534678912",
  "672195348",
  "198342567",
  "859761423",
  "426853791",
  "713924856",
  "961537284",
  "287419635",
  "345286179",
];

const MEDIUM_SOLUTION = [
  "418357692",
  "697142853",
  "352869714",
  "984725361",
  "765931428",
  "123486975",
  "876213549",
  "541698237",
  "239574186",
];

export const SUDOKU_LEVELS = [
  {
    name: "Facile",
    puzzle: [
      "530678012",
      "670100348",
      "008000507",
      "050001420",
      "400850001",
      "710920056",
      "061030200",
      "280019035",
      "345280009",
    ],
    solution: EASY_SOLUTION,
  },
  {
    name: "Intermédiaire",
    puzzle: [
      "018350092",
      "600000050",
      "002800700",
      "000705301",
      "060030400",
      "020006070",
      "876203500",
      "501090007",
      "030070100",
    ],
    solution: MEDIUM_SOLUTION,
  },
];


// Jour 16 : labyrinthes. # = mur, S = départ du cadeau, T = sapin.
export const MAZE_LEVELS = [
  [
    "#################",
    "#S......#...#.#.#",
    "#####.###.###.#.#",
    "#.....#.......#.#",
    "#.#.#.#.#######.#",
    "#...#...........#",
    "#.#####.#.#.#.#.#",
    "#...#.#.#.#...#.#",
    "#.###.#.#.#.#.#.#",
    "#.....#.#.#.#.#.#",
    "#.#.#.#####.#####",
    "#...#...#.#.#.#.#",
    "#.#.#.#.#.###.#.#",
    "#.#.#...........#",
    "#####.#.#.#.#.#.#",
    "#.....#.#.#.#.#T#",
    "#################",
  ],
  [
    "#####################",
    "#S............#.#.#.#",
    "#.#######.#.###.#.#.#",
    "#.....#.#.#.........#",
    "#.#.#.#.#.#.#.#.#####",
    "#.#.#.#.....#.#.....#",
    "#.#####.###.###.#.###",
    "#.....#.#.....#.#.#.#",
    "#.#####.###.#######.#",
    "#...#...#.#...#.....#",
    "#.###.#.#.#.#####.#.#",
    "#.........#.........#",
    "#.#.###.#.#.#.#.#.#.#",
    "#.#...#.#.#...#.#.#.#",
    "#.#.###.#####.#####.#",
    "#.#...#.....#.....#.#",
    "###.#####.#.#.#.#####",
    "#.....#...#.#.......#",
    "#.###.#.#.###.#.###.#",
    "#.#...#.#...#.#.#..T#",
    "#####################",
  ],
  [
    "#########################",
    "#S..........#.......#...#",
    "#.###.#.#.###.#####.#.###",
    "#...#.#...............#.#",
    "#.###.#####.###.#.###.#.#",
    "#...#.....#.#...#.#.....#",
    "#.#####.#####.#.#######.#",
    "#...#...#.....#.......#.#",
    "#.#####.###.#.#.#.#.###.#",
    "#.....#...#.#.#.#.#...#.#",
    "#.#.###.#######.#########",
    "#.#.#.........#.......#.#",
    "#.###########.#.###.###.#",
    "#.........#.......#.....#",
    "#.#.#.###.###.#########.#",
    "#.#.#...#.............#.#",
    "#####.#####.###.#####.###",
    "#.........#...#...#.....#",
    "###.#.#####.#######.#.#.#",
    "#...#.....#.......#...#.#",
    "###.#.#.###.###.###.#.#.#",
    "#...#.#.#.#.#.......#.#.#",
    "#.#.###.#.###.#.#.#.#.###",
    "#.#.#.........#...#.#..T#",
    "#########################",
  ],
];

// Brouillard : rayon (en cases) de ce qu'on voit autour du cadeau, null = tout visible.
export const MAZE_VISION = [null, 4.5, 3];

// Jour 19 : Simon. Nombre de cadeaux à retenir pour gagner, et nombre d’essais.
export const SIMON_GOAL = 8;
export const SIMON_LIVES = 3;

// Jour 12 : deux fois la même photo, mais la 2e a 7 retouches discrètes.
// x / y / r = centre et zone cliquable (en % de la photo).
// patch = rectangle retouché (x, y, w, h en %) : soit recopié depuis un autre
// endroit de la photo (from), soit recoloré (filter).
export const DIFFERENCES = {
  src: `${BASE}photos/photo5.jpeg`,
  ratio: "1600 / 1201",
  spots: [
    { x: 6.3, y: 15, r: 5, patch: { x: 2.8, y: 10.5, w: 7, h: 9, from: { x: 17, y: 10.5 } } },
    { x: 15, y: 35.4, r: 5, patch: { x: 12, y: 31.4, w: 6, h: 8, from: { x: 14, y: 19 } } },
    { x: 85.5, y: 40, r: 8, patch: { x: 78, y: 38, w: 15, h: 4, filter: "hue-rotate(200deg) saturate(1.3)" } },
    { x: 66, y: 84, r: 6, patch: { x: 61, y: 79, w: 10, h: 10, filter: "hue-rotate(120deg)" } },
    { x: 44.7, y: 33, r: 5, patch: { x: 43, y: 28, w: 3.8, h: 10, from: { x: 37, y: 17 } } },
    { x: 35, y: 68, r: 7, patch: { x: 31, y: 63, w: 8, h: 10, filter: "hue-rotate(110deg)" } },
    { x: 97, y: 33, r: 4, patch: { x: 94, y: 29, w: 6, h: 8, filter: "hue-rotate(60deg) saturate(1.4)" } },
  ],
};

// Jour 18 : puzzle coulissant 3 × 3.
export const PUZZLE_PHOTO = { src: `${BASE}photos/photo4.jpeg`, ratio: "4 / 3" };

// Jour 20 : photo floue. Elle devient plus nette à chaque erreur ou indice.
export const BLURRY_PHOTO = {
  src: `${BASE}photos/photo3.jpeg`,
  ratio: "2 / 3",
  question: "C’était où, et pour quoi ?",
  answers: ["benjamin", "Benjamin", "Benji", "galeries lafayette", "lafayette", "galeries"],
  reveal: "avec Benjamin, aux Galeries Lafayette !",
};

// Jour 22 : dans l’ordre chronologique. `ours: true` = un événement de vous deux.
// Pour en ajouter un (voyage, anniversaire…), glisse-le au bon endroit de la liste
// et pense à ajouter un numéro à TIMELINE_START.
export const TIMELINE_EVENTS = [
  { label: "La France est championne du monde de football", date: "15 juillet 2018" },
  { label: "Notre-Dame de Paris prend feu", date: "15 avril 2019" },
  { label: "Début du premier confinement en France", date: "17 mars 2020" },
  { label: "Nous deux, ensemble", date: "11 juin 2020", ours: true },
  { label: "La Russie envahit l’Ukraine", date: "24 février 2022" },
  { label: "Mort de la reine Elizabeth II", date: "8 septembre 2022" },
  { label: "L’Argentine remporte la Coupe du monde", date: "18 décembre 2022" },
  { label: "Cérémonie d’ouverture des JO de Paris", date: "26 juillet 2024" },
];

// Ordre de départ (mélangé) : indices dans TIMELINE_EVENTS.
export const TIMELINE_START = [4, 2, 7, 0, 3, 6, 1, 5];

// Jour 9 : films en emojis. `answers` = morceaux acceptés (sans accents ni majuscules).
export const MOVIE_QUESTIONS = [
  {
    clue: "👹🚪😱",
    hint: "Un film Pixar, avec Bob et Sulli.",
    answers: ["monstres"],
    title: "Monstres & Cie",
  },
  {
    clue: "🏙️😱🎬",
    hint: "Une comédie française culte des Nuls, qui se passe à Cannes.",
    answers: ["cite de la peur"],
    title: "La Cité de la peur",
  },
  {
    clue: "🚂👧🐉🛁",
    hint: "Un film d’animation japonais du studio Ghibli.",
    answers: ["chihiro"],
    title: "Le Voyage de Chihiro",
  },
];
