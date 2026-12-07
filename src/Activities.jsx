import { useEffect, useRef, useState } from "react";
import MotsFleches from "./motsmeles.jsx";
import {
  ACTIVITIES,
  BADABADA_SCENES,
  BLURRY_PHOTO,
  DIFFERENCES,
  EMOJI_QUESTIONS,
  HANGMAN_WORDS,
  MAZE_LEVELS,
  MAZE_VISION,
  MOVIE_QUESTIONS,
  MEMORY_PHOTOS,
  PUZZLE_PHOTO,
  SIMON_GOAL,
  SIMON_LIVES,
  SUDOKU_LEVELS,
  SUSCEPTIBLE_QUESTIONS,
  TIMELINE_EVENTS,
  TIMELINE_START,
  TRUE_FALSE_QUESTIONS,
} from "./activityData.js";
import "./activities.css";

const normalize = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const FORTUNE_PRIZES = [
  "Une nouvelle voiture",
  "Un set Lego de ton choix",
  "Un chocolat chaud",
  "1 milliard d’euros",
];

function AnswerQuiz({ question, answers, solution }) {
  const [value, setValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [checked, setChecked] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  function checkAnswer(event) {
    event.preventDefault();
    const guess = normalize(value);
    const correct =
      guess !== "" && answers.some((answer) => guess.includes(normalize(answer)));
    setIsCorrect(correct);
    setChecked(true);
    if (!correct) setWrongAttempts((attempts) => attempts + 1);
  }

  return (
    <div className="activity-panel">
      <p className="activity-prompt">{question}</p>
      <form className="answer-form" onSubmit={checkAnswer}>
        <input
          aria-label="Ta réponse"
          autoComplete="off"
          disabled={showSolution}
          onChange={(event) => {
            setValue(event.target.value);
            setIsCorrect(false);
            setChecked(false);
          }}
          placeholder="Écris ta réponse…"
          value={value}
        />
        <button className="activity-button" disabled={showSolution} type="submit">
          Valider
        </button>
      </form>
      {checked && (isCorrect || !showSolution) && (
        <p className={isCorrect ? "activity-feedback" : "activity-hint"}>
          {isCorrect ? "Oui, c’est ça !!!" : "Nopppp"}
        </p>
      )}
      {wrongAttempts >= 3 && !isCorrect && !showSolution && (
        <button
          className="activity-button"
          onClick={() => setShowSolution(true)}
          type="button"
        >
          Voir la solution
        </button>
      )}
      {showSolution && <p className="activity-feedback">{solution}</p>}
    </div>
  );
}

function makeMemoryDeck() {
  return [...MEMORY_PHOTOS, ...MEMORY_PHOTOS]
    .map((photo, index) => ({ ...photo, cardId: index }))
    .map((card) => ({ card, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ card }) => card);
}

function MemoryGame() {
  const [cards] = useState(makeMemoryDeck);
  const [openCards, setOpenCards] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    if (openCards.length !== 2) return undefined;
    const [first, second] = openCards;

    if (cards[first].id === cards[second].id) {
      setMatched((current) => [...current, cards[first].id]);
      setOpenCards([]);
      return undefined;
    }

    const timer = window.setTimeout(() => setOpenCards([]), 850);
    return () => window.clearTimeout(timer);
  }, [cards, openCards]);

  function flipCard(cardIndex) {
    if (
      openCards.length === 2 ||
      openCards.includes(cardIndex) ||
      matched.includes(cards[cardIndex].id)
    ) {
      return;
    }
    setOpenCards((current) => [...current, cardIndex]);
  }

  const isComplete = matched.length === MEMORY_PHOTOS.length;

  return (
    <div className="activity-panel">
      <div className="memory-grid">
        {cards.map((card, index) => {
          const isVisible =
            openCards.includes(index) || matched.includes(card.id);
          return (
            <button
              aria-label={`${card.label}${isVisible ? "" : ", retourner"}`}
              className={`memory-card${isVisible ? " is-visible" : ""}`}
              disabled={matched.includes(card.id)}
              key={card.cardId}
              onClick={() => flipCard(index)}
              type="button"
            >
              {isVisible ? (
                card.src ? (
                  <img
                    alt={card.label}
                    src={card.src}
                    style={{
                      transform: `scale(${card.imageZoom})`,
                      transformOrigin: "center bottom",
                      objectFit: card.imageFit,
                      objectPosition: card.imagePosition,
                    }}
                  />
                ) : (
                  <span>{card.label}</span>
                )
              ) : (
                <span aria-hidden="true">♥</span>
              )}
            </button>
          );
        })}
      </div>
      {isComplete && <p className="activity-feedback">T’as tout retrouvé !</p>}
    </div>
  );
}

function FortuneWheel() {
  const [spinning, setSpinning] = useState(false);
  const [winningPrize, setWinningPrize] = useState(null);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (!spinning) return undefined;
    const timer = window.setTimeout(() => setSpinning(false), 2050);
    return () => window.clearTimeout(timer);
  }, [spinning]);

  function spin() {
    const prizeIndex = FORTUNE_PRIZES.indexOf("Un chocolat chaud");
    const sliceCenter = 45 + prizeIndex * 90;

    setWinningPrize(prizeIndex);
    setRotation(5 * 360 + ((360 - sliceCenter) % 360));
    setSpinning(true);
  }

  return (
    <div className="activity-panel">
      <div className="fortune-wheel-frame">
        <span aria-hidden="true" className="fortune-pointer" />
        <div
          className={`fortune-wheel${spinning ? " is-spinning" : ""}`}
          style={{
            "--wheel-rotation": `${rotation}deg`,
            transform: `rotate(${rotation}deg)`,
          }}
        >
          {FORTUNE_PRIZES.map((prize, index) => (
            <span
              className={`fortune-prize fortune-prize-${index}`}
              key={prize}
              style={{ "--prize-angle": `${45 + index * 90}deg` }}
            >
              {prize}
            </span>
          ))}
          <span aria-hidden="true" className="fortune-wheel-center">♥</span>
        </div>
      </div>
      <button
        className="activity-button"
        disabled={spinning || winningPrize !== null}
        onClick={spin}
        type="button"
      >
        {spinning ? "Attends…" : winningPrize !== null ? "Bravo" : "Tourner"}
      </button>
      {!spinning && winningPrize !== null && (
        <p aria-live="polite" className="activity-feedback">
          Tu as gagné : {FORTUNE_PRIZES[winningPrize]} !
        </p>
      )}
    </div>
  );
}

function SusceptibleQuiz() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");

  if (questionIndex === SUSCEPTIBLE_QUESTIONS.length) {
    return <p className="activity-feedback">Bon… on est capables des deux.</p>;
  }

  return (
    <div className="activity-panel">
      <p className="activity-prompt">{SUSCEPTIBLE_QUESTIONS[questionIndex]}</p>
      {answer ? (
        <div>
          <p className="activity-feedback">
            {answer === "Toi" ? "Je savais que tu dirais ça." : "J’avoue, c’est moi."}
          </p>
          <button
            className="activity-button"
            onClick={() => {
              setAnswer("");
              setQuestionIndex((index) => index + 1);
            }}
            type="button"
          >
            La suite
          </button>
        </div>
      ) : (
        <div className="choice-row">
          <button className="activity-button" onClick={() => setAnswer("Toi")} type="button">
            Toi
          </button>
          <button className="activity-button" onClick={() => setAnswer("Moi")} type="button">
            Moi
          </button>
        </div>
      )}
      <p className="activity-hint">
        {questionIndex + 1} / {SUSCEPTIBLE_QUESTIONS.length}
      </p>
    </div>
  );
}

function EmojiQuiz() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answered, setAnswered] = useState(null);
  const question = EMOJI_QUESTIONS[questionIndex];

  if (!question) {
    return <p className="activity-feedback">Pas mal, tu t’en rappelles mieux que moi !</p>;
  }

  const isCorrect = answered === question.answer;

  return (
    <div className="activity-panel">
      <p className="emoji-clue">{question.clue}</p>
      <p className="activity-prompt">{question.question}</p>
      <div className="choice-column">
        {question.choices.map((choice, index) => (
          <button
            className={`choice-button${answered === index ? " is-selected" : ""}`}
            disabled={answered !== null}
            key={choice}
            onClick={() => setAnswered(index)}
            type="button"
          >
            {choice}
          </button>
        ))}
      </div>
      {answered !== null && (
        <div className="answer-result">
          <p className={isCorrect ? "activity-feedback" : "activity-hint"}>
            {isCorrect ? "Oui, c’est ça !" : `Non, c’était ${question.choices[question.answer]}.`}
          </p>
          <button
            className="activity-button"
            onClick={() => {
              setAnswered(null);
              setQuestionIndex((index) => index + 1);
            }}
            type="button"
          >
            {questionIndex + 1 === EMOJI_QUESTIONS.length ? "C’est bon" : "La suite"}
          </button>
        </div>
      )}
    </div>
  );
}

function MovieQuiz() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [wrong, setWrong] = useState(0);
  const [status, setStatus] = useState("playing"); // playing | found | revealed
  const [score, setScore] = useState(0);
  const question = MOVIE_QUESTIONS[index];

  if (!question) {
    return (
      <div className="activity-panel">
        <p className="activity-feedback">
          {score} / {MOVIE_QUESTIONS.length} sans aide.{" "}
          {score === MOVIE_QUESTIONS.length ? "Culture ciné validée." : "On refera une soirée film pour réviser."}
        </p>
      </div>
    );
  }

  function submit(event) {
    event.preventDefault();
    const guess = normalize(answer);
    if (!guess) return;

    if (question.answers.some((good) => guess.includes(normalize(good)))) {
      if (wrong === 0) setScore((value) => value + 1);
      setStatus("found");
    } else {
      setWrong((value) => value + 1);
    }
    setAnswer("");
  }

  function next() {
    setIndex((value) => value + 1);
    setWrong(0);
    setStatus("playing");
    setAnswer("");
  }

  return (
    <div className="activity-panel">
      <p className="activity-hint">
        Film {index + 1} / {MOVIE_QUESTIONS.length}
      </p>
      <p className="emoji-clue">{question.clue}</p>
      {status === "playing" ? (
        <>
          <form className="answer-form" onSubmit={submit}>
            <input
              aria-label="Titre du film"
              autoComplete="off"
              onChange={(event) => setAnswer(event.target.value)}
              placeholder="Le titre du film…"
              value={answer}
            />
            <button className="activity-button" type="submit">
              Valider
            </button>
          </form>
          {wrong > 0 && <p className="activity-hint">Non, pas celui-là.</p>}
          {wrong >= 1 && <p className="activity-hint">Indice : {question.hint}</p>}
          {wrong >= 3 && (
            <button
              className="activity-button is-quiet"
              onClick={() => setStatus("revealed")}
              type="button"
            >
              Donne-moi la réponse
            </button>
          )}
        </>
      ) : (
        <div className="answer-result">
          <p className={status === "found" ? "activity-feedback" : "activity-hint"}>
            {status === "found" ? "Oui, c’est ça : " : "C’était : "}
            {question.title}
          </p>
          <button className="activity-button" onClick={next} type="button">
            {index + 1 === MOVIE_QUESTIONS.length ? "Voir mon score" : "Le suivant"}
          </button>
        </div>
      )}
    </div>
  );
}

function BadabadaGame() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [found, setFound] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [message, setMessage] = useState("");
  const scene = BADABADA_SCENES[sceneIndex];

  useEffect(() => {
    if (!isCelebrating) return undefined;

    const timer = window.setTimeout(() => {
      if (solvedCount < BADABADA_SCENES.length) {
        setSceneIndex(solvedCount);
        setMessage("");
      } else {
        setFound(true);
      }
      setIsCelebrating(false);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [isCelebrating, solvedCount]);

  function checkLocation(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    const isTarget =
      event.detail === 0 ||
      (Math.abs(x - scene.target.x) <= 5 &&
        Math.abs(y - scene.target.y) <= 8);

    if (!isTarget) {
      setMessage("Non, pas là !");
      return;
    }

    const nextCount = sceneIndex + 1;
    setSolvedCount(nextCount);
    setIsCelebrating(true);
    setMessage(
      nextCount === BADABADA_SCENES.length
        ? "Bravo, tu as trouvé Badabada !"
        : "Bien trouvé ! La suite arrive…",
    );
  }

  return (
    <div className="activity-panel">
      <p className="activity-prompt">Badabada s’est caché. Tu le vois ?</p>
      <p
        aria-label={`Progression : ${solvedCount} sur ${BADABADA_SCENES.length}`}
        className="badabada-progress"
      >
        {solvedCount}/{BADABADA_SCENES.length}
      </p>
      <button
        aria-label={`Image ${sceneIndex + 1} sur ${BADABADA_SCENES.length} : cliquer sur Badabada`}
        className="badabada-scene"
        disabled={found || isCelebrating}
        onClick={checkLocation}
        type="button"
      >
        <img alt={`Scène ${sceneIndex + 1}`} src={scene.src} />
      </button>
      {message && (
        <p
          aria-live="polite"
          className={`activity-feedback badabada-message${isCelebrating ? " is-celebrating" : ""}`}
          role="status"
        >
          {isCelebrating && (
            <span aria-hidden="true" className="badabada-check">
              ✓
            </span>
          )}
          <span>{message}</span>
        </p>
      )}
    </div>
  );
}

function Hangman() {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const [wordIndex, setWordIndex] = useState(0);
  const [guessed, setGuessed] = useState([]);
  const [definitionUsed, setDefinitionUsed] = useState(false);
  const [letterHintUsed, setLetterHintUsed] = useState(false);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const current = HANGMAN_WORDS[wordIndex];
  const normalizedWord = [...current.word].map((letter) =>
    normalize(letter).toUpperCase(),
  );
  const mistakes = guessed.filter((letter) => !normalizedWord.includes(letter)).length;
  const won = normalizedWord.every((letter) => guessed.includes(letter));
  const lost = mistakes >= 6 && !won;
  const roundResolved = won || lost;

  useEffect(() => {
    if (!roundResolved || gameComplete) return undefined;

    const timer = window.setTimeout(() => {
      if (won) setScore((currentScore) => currentScore + 1);
      if (wordIndex + 1 === HANGMAN_WORDS.length) {
        setGameComplete(true);
        return;
      }

      setWordIndex((currentIndex) => currentIndex + 1);
      setGuessed([]);
      setDefinitionUsed(false);
      setLetterHintUsed(false);
    }, 1400);

    return () => window.clearTimeout(timer);
  }, [gameComplete, roundResolved, wordIndex, won]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (roundResolved || gameComplete) return;
      const letter = normalize(event.key).toUpperCase();
      if (!/^[A-Z]$/.test(letter)) return;
      setGuessed((current) =>
        current.includes(letter) ? current : [...current, letter],
      );
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [roundResolved, gameComplete]);

  if (gameComplete) {
    return (
      <div className="activity-panel">
        <p className="activity-prompt">Partie terminée !</p>
        <p className="activity-feedback">
          Score final : {score}/{HANGMAN_WORDS.length}
        </p>
      </div>
    );
  }

  function revealRandomLetter() {
    const hiddenLetters = [
      ...new Set(normalizedWord.filter((letter) => !guessed.includes(letter))),
    ];
    const letter = hiddenLetters[Math.floor(Math.random() * hiddenLetters.length)];
    setGuessed((currentGuesses) => [...currentGuesses, letter]);
    setLetterHintUsed(true);
  }

  return (
    <div className="activity-panel">
      <p className="activity-hint">
        Mot {wordIndex + 1}/{HANGMAN_WORDS.length} · Score : {score}/
        {HANGMAN_WORDS.length}
      </p>
      <svg
        aria-label={`Pendu : ${mistakes} erreurs sur 6`}
        className="hangman-drawing"
        role="img"
        viewBox="0 0 180 190"
      >
        <g className="hangman-gallows">
          <path d="M20 175h140M50 175V20h75v20" />
        </g>
        <g className="hangman-person">
          {mistakes >= 1 && <circle cx="125" cy="58" r="15" />}
          {mistakes >= 2 && <path d="M125 73v48" />}
          {mistakes >= 3 && <path d="m125 85-24 23" />}
          {mistakes >= 4 && <path d="m125 85 24 23" />}
          {mistakes >= 5 && <path d="m125 121-22 32" />}
          {mistakes >= 6 && <path d="m125 121 22 32" />}
        </g>
      </svg>
      <p className="hangman-word">
        {[...current.word].map((letter, index) => (
          <span key={`${letter}-${index}`}>
            {guessed.includes(normalize(letter).toUpperCase()) || lost
              ? letter
              : "_"}
          </span>
        ))}
      </p>
      <div className="hangman-hints">
        <button
          className="activity-button"
          disabled={definitionUsed || roundResolved}
          onClick={() => setDefinitionUsed(true)}
          type="button"
        >
          Indice : définition
        </button>
        <button
          className="activity-button"
          disabled={letterHintUsed || roundResolved}
          onClick={revealRandomLetter}
          type="button"
        >
          Indice : révéler une lettre
        </button>
      </div>
      {definitionUsed && (
        <p className="activity-hint hangman-definition">
          {current.definition}
        </p>
      )}
      <div className="letter-board">
        {alphabet.map((letter) => (
          <button
            disabled={guessed.includes(letter) || roundResolved}
            key={letter}
            onClick={() => setGuessed((current) => [...current, letter])}
            type="button"
          >
            {letter}
          </button>
        ))}
      </div>
      <p className="activity-hint">Erreurs : {mistakes}/6</p>
      {roundResolved && (
        <p aria-live="polite" className="activity-feedback" role="status">
          {won
            ? "Bien joué, le mot est trouvé ! +1 point."
            : `Le bonhomme est complet. C’était ${current.word} ; ce mot ne compte pas dans le score.`}
        </p>
      )}
    </div>
  );
}

function CouponActivity({ message }) {
  return (
    <div className="coupon">
      <p className="coupon-message">{message}</p>
      <span aria-hidden="true" className="coupon-heart">♥</span>
    </div>
  );
}

const photoUrl = (path) => `url("${path}")`;

function DifferencesGame() {
  const { src, ratio, spots } = DIFFERENCES;
  const [found, setFound] = useState([]);
  const [miss, setMiss] = useState(null);
  const [hint, setHint] = useState(null);
  const complete = found.length === spots.length;

  useEffect(() => {
    if (!miss) return undefined;
    const timer = window.setTimeout(() => setMiss(null), 600);
    return () => window.clearTimeout(timer);
  }, [miss]);

  useEffect(() => {
    if (hint === null) return undefined;
    const timer = window.setTimeout(() => setHint(null), 1800);
    return () => window.clearTimeout(timer);
  }, [hint]);

  function pick(event) {
    if (complete) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    const squash = bounds.height / bounds.width;
    const index = spots.findIndex(
      (spot, i) =>
        !found.includes(i) &&
        Math.hypot(x - spot.x, (y - spot.y) * squash) <= spot.r,
    );

    if (index === -1) {
      setMiss({ x, y, id: Date.now() });
      return;
    }
    setHint(null);
    setFound((current) => [...current, index]);
  }

  function giveHint() {
    setHint(spots.findIndex((_, i) => !found.includes(i)));
  }

  return (
    <div className="activity-panel diff-panel">
      <p className="activity-prompt">
        Ces deux photos ont 7 différences, et elles sont discrètes. Clique
        dessus quand tu les vois.
      </p>
      <p className="diff-count" role="status">
        {found.length} / {spots.length}
      </p>
      <div className="diff-pair">
        {["A", "B"].map((side) => (
          <div
            className="diff-frame"
            key={side}
            onClick={pick}
            style={{ aspectRatio: ratio }}
          >
            <img alt={`Photo ${side}`} draggable="false" src={src} />
            {side === "B" &&
              spots.map((spot, index) => {
                const { x, y, w, h, from, filter } = spot.patch;
                const source = from ?? { x, y };
                return (
                  <span
                    aria-hidden="true"
                    className="diff-patch"
                    key={index}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      width: `${w}%`,
                      height: `${h}%`,
                      backgroundImage: photoUrl(src),
                      backgroundSize: `${10000 / w}% ${10000 / h}%`,
                      backgroundPosition: `${(source.x / (100 - w)) * 100}% ${(source.y / (100 - h)) * 100}%`,
                      filter,
                    }}
                  />
                );
              })}
            {found.map((index) => (
              <span
                aria-hidden="true"
                className="diff-ring"
                key={index}
                style={{
                  left: `${spots[index].x}%`,
                  top: `${spots[index].y}%`,
                  width: `${spots[index].r * 2}%`,
                }}
              />
            ))}
            {hint !== null && (
              <span
                aria-hidden="true"
                className="diff-ring is-hint"
                style={{
                  left: `${spots[hint].x}%`,
                  top: `${spots[hint].y}%`,
                  width: `${spots[hint].r * 2.4}%`,
                }}
              />
            )}
            {miss && (
              <span
                aria-hidden="true"
                className="diff-miss"
                key={miss.id}
                style={{ left: `${miss.x}%`, top: `${miss.y}%` }}
              >
                ×
              </span>
            )}
          </div>
        ))}
      </div>
      {complete ? (
        <p className="activity-feedback" role="status">
          T’as tout trouvé, bravo !
        </p>
      ) : (
        <button className="activity-button" onClick={giveHint} type="button">
          Un petit indice
        </button>
      )}
    </div>
  );
}

const puzzleNeighbours = (index) => {
  const row = Math.floor(index / 3);
  const column = index % 3;
  const result = [];
  if (row > 0) result.push(index - 3);
  if (row < 2) result.push(index + 3);
  if (column > 0) result.push(index - 1);
  if (column < 2) result.push(index + 1);
  return result;
};

const isPuzzleSolved = (tiles) =>
  tiles.every((tile, index) => tile === (index + 1) % 9);

// On mélange en jouant des coups au hasard depuis la grille finie :
// le puzzle est donc toujours résoluble.
function shufflePuzzle() {
  let tiles;
  do {
    tiles = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    let empty = 8;
    let previous = -1;
    for (let move = 0; move < 160; move += 1) {
      const options = puzzleNeighbours(empty).filter((n) => n !== previous);
      const choice = options[Math.floor(Math.random() * options.length)];
      [tiles[empty], tiles[choice]] = [tiles[choice], tiles[empty]];
      previous = empty;
      empty = choice;
    }
  } while (isPuzzleSolved(tiles));
  return tiles;
}

function PhotoPuzzle() {
  const [tiles, setTiles] = useState(shufflePuzzle);
  const [moves, setMoves] = useState(0);
  const [peek, setPeek] = useState(false);
  const complete = isPuzzleSolved(tiles);

  function moveTile(index) {
    const emptyIndex = tiles.indexOf(0);
    if (complete || !puzzleNeighbours(index).includes(emptyIndex)) return;
    setTiles((current) => {
      const next = [...current];
      [next[index], next[emptyIndex]] = [next[emptyIndex], next[index]];
      return next;
    });
    setMoves((count) => count + 1);
  }

  return (
    <div className="activity-panel">
      <p className="activity-prompt">Remets la photo en ordre.</p>
      <div
        className={`photo-puzzle${complete ? " is-complete" : ""}`}
        style={{ aspectRatio: PUZZLE_PHOTO.ratio }}
      >
        {tiles.map((tile, index) => {
          const shown = tile === 0 ? (complete ? 9 : 0) : tile;
          const column = shown === 0 ? 0 : (shown - 1) % 3;
          const row = shown === 0 ? 0 : Math.floor((shown - 1) / 3);
          return (
            <button
              aria-label={tile === 0 ? "Case vide" : `Morceau ${tile}`}
              className={shown === 0 ? "is-empty" : ""}
              disabled={tile === 0 || complete}
              key={tile}
              onClick={() => moveTile(index)}
              style={
                shown === 0
                  ? undefined
                  : {
                      backgroundImage: photoUrl(PUZZLE_PHOTO.src),
                      backgroundPosition: `${column * 50}% ${row * 50}%`,
                    }
              }
              type="button"
            />
          );
        })}
        {peek && !complete && (
          <img
            alt="La photo à reconstituer"
            className="puzzle-peek"
            src={PUZZLE_PHOTO.src}
          />
        )}
      </div>
      <p className="activity-hint">
        {complete
          ? `Réussi en ${moves} coup${moves > 1 ? "s" : ""}.`
          : `${moves} coup${moves > 1 ? "s" : ""}`}
      </p>
      {complete ? (
        <p className="activity-feedback" role="status">
          C’est bon, t’as réussi.
        </p>
      ) : (
        <button
          aria-pressed={peek}
          className="activity-button"
          onClick={() => setPeek((value) => !value)}
          type="button"
        >
          {peek ? "Cacher la photo" : "Voir la photo"}
        </button>
      )}
    </div>
  );
}

const BLUR_STEPS = [26, 17, 10, 5, 0];

function BlurryPhotoGuess() {
  const [answer, setAnswer] = useState("");
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState(false);
  const [message, setMessage] = useState("");
  const lastStep = BLUR_STEPS.length - 1;
  const clear = solved || step >= lastStep;

  function submit(event) {
    event.preventDefault();
    const guess = normalize(answer);
    if (!guess) return;

    if (BLURRY_PHOTO.answers.some((good) => guess.includes(normalize(good)))) {
      setSolved(true);
      setMessage("");
    } else {
      setStep((current) => Math.min(current + 1, lastStep));
      setMessage("Non… mais elle est un peu moins floue.");
    }
    setAnswer("");
  }

  return (
    <div className="activity-panel">
      <p className="activity-prompt">{BLURRY_PHOTO.question}</p>
      <div
        className="blurry-frame"
        style={{ aspectRatio: BLURRY_PHOTO.ratio }}
      >
        <img
          alt={clear ? "La photo, enfin nette" : "Une photo très floue"}
          src={BLURRY_PHOTO.src}
          style={{
            filter: `blur(${solved ? 0 : BLUR_STEPS[step]}px)`,
            transform: clear ? "none" : "scale(1.12)",
          }}
        />
      </div>
      {clear ? (
        <p className="activity-feedback" role="status">
          {solved ? "Oui, c’est ça ! " : "Bon t'as perdu. "}
          C’était {BLURRY_PHOTO.reveal}
        </p>
      ) : (
        <>
          <form className="answer-form" onSubmit={submit}>
            <input
              aria-label="Ta réponse"
              autoComplete="off"
              onChange={(event) => setAnswer(event.target.value)}
              placeholder="Je dis…"
              value={answer}
            />
            <button className="activity-button" type="submit">
              Deviner
            </button>
          </form>
          {message && <p className="activity-hint">{message}</p>}
          <button
            className="activity-button is-quiet"
            onClick={() => setStep((current) => Math.min(current + 1, lastStep))}
            type="button"
          >
            Un coup de pouce
          </button>
        </>
      )}
    </div>
  );
}

function TimelineGame() {
  const [order, setOrder] = useState(TIMELINE_START);
  const [checked, setChecked] = useState(false);
  const complete = order.every((value, index) => value === index);
  const wellPlaced = order.filter((value, index) => value === index).length;

  function shift(index, direction) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= order.length) return;
    setChecked(false);
    setOrder((current) => {
      const next = [...current];
      [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
      return next;
    });
  }

  return (
    <div className="activity-panel">
      <p className="activity-prompt">
        Remets ces événements dans l’ordre, du plus ancien au plus récent.
      </p>
      <ol className="timeline-list">
        {order.map((eventIndex, index) => {
          const event = TIMELINE_EVENTS[eventIndex];
          const placed = checked && eventIndex === index;
          return (
            <li
              className={`${event.ours && complete ? "is-ours" : ""}${placed ? " is-placed" : ""}`}
              key={eventIndex}
            >
              <span aria-hidden="true" className="timeline-dot">
                {complete && event.ours ? "♥" : index + 1}
              </span>
              <span className="timeline-text">
                {event.label}
                {complete && <small>{event.date}</small>}
              </span>
              <div className="timeline-controls">
                <button
                  aria-label={`Monter : ${event.label}`}
                  disabled={complete || index === 0}
                  onClick={() => shift(index, -1)}
                  type="button"
                >
                  ↑
                </button>
                <button
                  aria-label={`Descendre : ${event.label}`}
                  disabled={complete || index === order.length - 1}
                  onClick={() => shift(index, 1)}
                  type="button"
                >
                  ↓
                </button>
              </div>
            </li>
          );
        })}
      </ol>
      {complete ? (
        <p className="activity-feedback" role="status">
          Et le 11 juin 2020, c’était nous.
        </p>
      ) : (
        <>
          <button
            className="activity-button"
            onClick={() => setChecked(true)}
            type="button"
          >
            Vérifier
          </button>
          {checked && (
            <p className="activity-hint" role="status">
              {wellPlaced} / {order.length} bien placés
            </p>
          )}
        </>
      )}
    </div>
  );
}

const findMazeCell = (maze, symbol) => {
  const row = maze.findIndex((line) => line.includes(symbol));
  return [row, maze[row].indexOf(symbol)];
};

function MazeGame() {
  const [level, setLevel] = useState(0);
  const [pos, setPos] = useState(() => findMazeCell(MAZE_LEVELS[0], "S"));
  const [visited, setVisited] = useState(() => new Set());
  const [steps, setSteps] = useState(0);
  const [seen, setSeen] = useState(() => new Set());
  const [reached, setReached] = useState(false);
  const [finished, setFinished] = useState(false);
  const swipeStart = useRef(null);
  const maze = MAZE_LEVELS[level];
  const size = maze.length;
  const vision = MAZE_VISION[level];

  // Le brouillard se lève autour du cadeau, et ce qu'on a déjà vu reste visible en sombre.
  useEffect(() => {
    if (!vision) return;
    setSeen((current) => {
      const next = new Set(current);
      for (let row = 0; row < size; row += 1) {
        for (let column = 0; column < size; column += 1) {
          if (Math.hypot(row - pos[0], column - pos[1]) <= vision) {
            next.add(`${row},${column}`);
          }
        }
      }
      return next;
    });
  }, [pos, level, vision, size]);

  // Le cadeau glisse tout droit jusqu'au prochain mur ou carrefour.
  function move(rowChange, columnChange) {
    if (reached || finished) return;
    const open = (row, column) =>
      maze[row]?.[column] !== undefined && maze[row][column] !== "#";

    let [row, column] = pos;
    const path = [];
    while (open(row + rowChange, column + columnChange)) {
      path.push(`${row},${column}`);
      row += rowChange;
      column += columnChange;
      if (maze[row][column] === "T") break;
      const exits = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(
        ([dr, dc]) =>
          !(dr === -rowChange && dc === -columnChange) &&
          open(row + dr, column + dc),
      ).length;
      if (exits !== 1 || !open(row + rowChange, column + columnChange)) break;
    }
    if (path.length === 0) return;

    setVisited((current) => new Set([...current, ...path]));
    setPos([row, column]);
    setSteps((count) => count + path.length);
    if (maze[row][column] === "T") setReached(true);
  }

  useEffect(() => {
    function onKeyDown(event) {
      const directions = {
        ArrowUp: [-1, 0],
        ArrowDown: [1, 0],
        ArrowLeft: [0, -1],
        ArrowRight: [0, 1],
        w: [-1, 0],
        s: [1, 0],
        a: [0, -1],
        d: [0, 1],
      };
      const direction = directions[event.key];
      if (!direction || event.metaKey || event.ctrlKey || event.altKey) return;
      event.preventDefault();
      move(...direction);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => {
    if (!reached) return undefined;
    const timer = window.setTimeout(() => {
      if (level + 1 === MAZE_LEVELS.length) {
        setFinished(true);
      } else {
        setLevel(level + 1);
        setPos(findMazeCell(MAZE_LEVELS[level + 1], "S"));
        setVisited(new Set());
        setSeen(new Set());
        setSteps(0);
      }
      setReached(false);
    }, 1300);
    return () => window.clearTimeout(timer);
  }, [reached, level]);

  function onPointerUp(event) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) move(0, dx > 0 ? 1 : -1);
    else move(dy > 0 ? 1 : -1, 0);
  }

  if (finished) {
    return (
      <div className="activity-panel">
        <p className="maze-trophy" aria-hidden="true">🎄</p>
        <p className="activity-feedback" role="status">
          Les trois cadeaux sont sous le sapin. Bravo !
        </p>
      </div>
    );
  }

  return (
    <div className="activity-panel">
      <p className="activity-prompt">
        Guide le cadeau jusqu’au sapin. Il glisse tout droit jusqu’au prochain
        mur ou carrefour. Attention : plus tu avances, moins tu y vois clair.
      </p>
      <p className="activity-hint">
        Niveau {level + 1} / {MAZE_LEVELS.length} · {steps} pas
      </p>
      <div
        className="maze"
        onPointerDown={(event) => {
          swipeStart.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={onPointerUp}
        style={{ "--size": size }}
      >
        {maze.flatMap((line, row) =>
          [...line].map((symbol, column) => {
            const isPlayer = pos[0] === row && pos[1] === column;
            const isTrail = visited.has(`${row},${column}`);
            const inSight =
              !vision || Math.hypot(row - pos[0], column - pos[1]) <= vision;
            const wasSeen = !vision || seen.has(`${row},${column}`);
            const fog = !inSight ? (wasSeen ? " is-remembered" : " is-fog") : "";
            return (
              <span
                className={`maze-cell${symbol === "#" ? " is-wall" : ""}${isTrail ? " is-trail" : ""}${fog}`}
                key={`${row}-${column}`}
              >
                {isPlayer ? (
                  <span className={reached ? "maze-gift is-arrived" : "maze-gift"}>🎁</span>
                ) : symbol === "T" && wasSeen ? (
                  "🎄"
                ) : (
                  ""
                )}
              </span>
            );
          }),
        )}
      </div>
      <div aria-label="Déplacer le cadeau" className="maze-pad" role="group">
        <button aria-label="Haut" onClick={() => move(-1, 0)} type="button">↑</button>
        <button aria-label="Gauche" onClick={() => move(0, -1)} type="button">←</button>
        <button aria-label="Bas" onClick={() => move(1, 0)} type="button">↓</button>
        <button aria-label="Droite" onClick={() => move(0, 1)} type="button">→</button>
      </div>
      {reached && (
        <p className="activity-feedback" role="status">
          {level + 1 === MAZE_LEVELS.length
            ? "Dernier cadeau arrivé !"
            : "Arrivé ! Niveau suivant…"}
        </p>
      )}
    </div>
  );
}

const SIMON_PADS = [
  { name: "rouge", frequency: 262 },
  { name: "vert", frequency: 330 },
  { name: "doré", frequency: 392 },
  { name: "bleu", frequency: 523 },
];

function SimonGame() {
  const [sequence, setSequence] = useState([]);
  const [phase, setPhase] = useState("idle"); // idle | showing | input | won | lost
  const [lit, setLit] = useState(null);
  const [step, setStep] = useState(0);
  const [lives, setLives] = useState(SIMON_LIVES);
  const [message, setMessage] = useState("");
  const audio = useRef(null);
  const timers = useRef([]);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      audio.current?.close?.();
    },
    [],
  );

  function later(callback, delay) {
    timers.current.push(window.setTimeout(callback, delay));
  }

  function beep(index) {
    try {
      const context = audio.current;
      if (!context) return;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "triangle";
      oscillator.frequency.value = SIMON_PADS[index].frequency;
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.25, context.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.4);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.42);
    } catch {
      // pas de son : le jeu reste jouable avec les couleurs seules
    }
  }

  function flash(index, duration = 260) {
    setLit(index);
    beep(index);
    later(() => setLit(null), duration);
  }

  function playSequence(notes) {
    setPhase("showing");
    setStep(0);
    // Plus la suite est longue, plus ça va vite.
    const gap = Math.max(300, 470 - notes.length * 22);
    notes.forEach((note, position) => {
      later(() => flash(note, gap * 0.62), 450 + position * gap);
    });
    later(() => {
      setPhase("input");
      setMessage("À toi !");
    }, 450 + notes.length * gap);
  }

  function start() {
    try {
      audio.current = audio.current ?? new (window.AudioContext || window.webkitAudioContext)();
      audio.current.resume?.();
    } catch {
      audio.current = null;
    }
    timers.current.forEach((timer) => window.clearTimeout(timer));
    const first = [Math.floor(Math.random() * 4)];
    setSequence(first);
    setLives(SIMON_LIVES);
    setMessage("Regarde bien…");
    playSequence(first);
  }

  function press(index) {
    if (phase !== "input") return;
    flash(index, 220);

    if (index === sequence[step]) {
      if (step + 1 < sequence.length) {
        setStep(step + 1);
        return;
      }
      if (sequence.length === SIMON_GOAL) {
        setPhase("won");
        return;
      }
      setPhase("showing");
      setMessage("Bien ! Un de plus…");
      const next = [...sequence, Math.floor(Math.random() * 4)];
      later(() => {
        setSequence(next);
        setMessage("Regarde bien…");
        playSequence(next);
      }, 600);
      return;
    }

    const remaining = lives - 1;
    setLives(remaining);
    if (remaining <= 0) {
      setPhase("lost");
      return;
    }
    setPhase("showing");
    setMessage("Raté ! On le rejoue.");
    later(() => {
      setMessage("Regarde bien…");
      playSequence(sequence);
    }, 800);
  }

  const playing = phase === "showing" || phase === "input";

  return (
    <div className="activity-panel">
      <p className="activity-prompt">
        Les cadeaux s’allument dans un certain ordre. Refais la même suite.
      </p>
      {playing && (
        <p className="simon-status">
          Cadeau {sequence.length} / {SIMON_GOAL} ·{" "}
          <span aria-label={`${lives} essais restants`}>
            {"♥".repeat(lives)}
            {"♡".repeat(SIMON_LIVES - lives)}
          </span>
        </p>
      )}
      <div className="simon-board">
        {SIMON_PADS.map((pad, index) => (
          <button
            aria-label={`Cadeau ${pad.name}`}
            className={`simon-pad simon-pad--${index}${lit === index ? " is-lit" : ""}`}
            disabled={phase !== "input"}
            key={pad.name}
            onClick={() => press(index)}
            type="button"
          />
        ))}
      </div>
      <p className="activity-hint" role="status">{playing ? message : ""}</p>
      {phase === "idle" && (
        <button className="activity-button" onClick={start} type="button">
          C’est parti
        </button>
      )}
      {phase === "won" && (
        <>
          <p className="activity-feedback" role="status">
            {SIMON_GOAL} cadeaux sans une erreur de trop : mémoire d’éléphant.
          </p>
          <button className="activity-button is-quiet" onClick={start} type="button">
            Rejouer
          </button>
        </>
      )}
      {phase === "lost" && (
        <>
          <p className="activity-feedback" role="status">
            Dommage, tu es arrivée à {sequence.length}. On retente ?
          </p>
          <button className="activity-button" onClick={start} type="button">
            Rejouer
          </button>
        </>
      )}
    </div>
  );
}

function TrueFalseQuiz() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const question = TRUE_FALSE_QUESTIONS[questionIndex];
  const total = TRUE_FALSE_QUESTIONS.length;

  if (!question) {
    return (
      <div className="activity-panel">
        <p className="activity-feedback">
          {score} / {total}.{" "}
          {score === total
            ? "Sans faute. Évidemment."
            : score >= total - 2
              ? "Pas mal !"
              : "Il va falloir réviser ton histoire."}
        </p>
      </div>
    );
  }

  function choose(value) {
    setAnswer(value);
    if (value === question.answer) setScore((current) => current + 1);
  }

  const isCorrect = answer === question.answer;

  return (
    <div className="activity-panel">
      <p className="activity-hint">
        {questionIndex + 1} / {total}
      </p>
      <p className="activity-prompt">{question.statement}</p>
      {answer === null ? (
        <div className="choice-row">
          <button className="activity-button" onClick={() => choose(true)} type="button">
            Vrai
          </button>
          <button className="activity-button" onClick={() => choose(false)} type="button">
            Faux
          </button>
        </div>
      ) : (
        <div>
          <p className={isCorrect ? "activity-feedback" : "activity-hint"}>
            {isCorrect ? "Bien vu !" : "Raté !"} C’est{" "}
            {question.answer ? "vrai" : "faux"} : {question.explain}
          </p>
          <button
            className="activity-button"
            onClick={() => {
              setAnswer(null);
              setQuestionIndex((index) => index + 1);
            }}
            type="button"
          >
            {questionIndex + 1 === total ? "Voir mon score" : "La suite"}
          </button>
        </div>
      )}
    </div>
  );
}

const createSudokuBoard = (puzzle) =>
  puzzle.map((row) => [...row].map(Number));

const createSudokuNotes = () =>
  Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => []));

const firstEmptySudokuCell = (puzzle) => {
  const row = puzzle.findIndex((values) => values.includes("0"));
  return [row, puzzle[row].indexOf("0")];
};

function SudokuGame() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [board, setBoard] = useState(() =>
    createSudokuBoard(SUDOKU_LEVELS[0].puzzle),
  );
  const [notes, setNotes] = useState(createSudokuNotes);
  const [selectedCell, setSelectedCell] = useState(() =>
    firstEmptySudokuCell(SUDOKU_LEVELS[0].puzzle),
  );
  const [isDraftMode, setIsDraftMode] = useState(false);
  const [errors, setErrors] = useState(0);
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const [isGameComplete, setIsGameComplete] = useState(false);
  const level = SUDOKU_LEVELS[levelIndex];
  const [selectedRow, selectedColumn] = selectedCell;
  const selectedValue = board[selectedRow][selectedColumn];
  const filledCount = board.flat().filter(Boolean).length;

  useEffect(() => {
    if (!isLevelComplete) return undefined;

    const timer = window.setTimeout(() => {
      if (levelIndex + 1 === SUDOKU_LEVELS.length) {
        setIsGameComplete(true);
      } else {
        const nextLevel = SUDOKU_LEVELS[levelIndex + 1];
        setLevelIndex((currentIndex) => currentIndex + 1);
        setBoard(createSudokuBoard(nextLevel.puzzle));
        setNotes(createSudokuNotes());
        setSelectedCell(firstEmptySudokuCell(nextLevel.puzzle));
        setIsDraftMode(false);
      }
      setIsLevelComplete(false);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [isLevelComplete, levelIndex]);

  function isConflicting(rowIndex, columnIndex) {
    const value = board[rowIndex][columnIndex];
    if (!value) return false;

    return (
      board[rowIndex].some(
        (cell, index) => index !== columnIndex && cell === value,
      ) ||
      board.some(
        (row, index) => index !== rowIndex && row[columnIndex] === value,
      ) ||
      board
        .slice(Math.floor(rowIndex / 3) * 3, Math.floor(rowIndex / 3) * 3 + 3)
        .some((row, boxRowIndex) =>
          row
            .slice(Math.floor(columnIndex / 3) * 3, Math.floor(columnIndex / 3) * 3 + 3)
            .some(
              (cell, boxColumnIndex) =>
                cell === value &&
                (boxRowIndex !== rowIndex % 3 ||
                  boxColumnIndex !== columnIndex % 3),
            ),
        )
    );
  }

  function enterNumber(number) {
    const [rowIndex, columnIndex] = selectedCell;
    if (
      level.puzzle[rowIndex][columnIndex] !== "0" ||
      isLevelComplete ||
      isGameComplete
    ) {
      return;
    }

    if (isDraftMode) {
      if (board[rowIndex][columnIndex] !== 0) return;

      setNotes((currentNotes) =>
        currentNotes.map((row, currentRowIndex) =>
          currentRowIndex === rowIndex
            ? row.map((cellNotes, currentColumnIndex) => {
                if (currentColumnIndex !== columnIndex) return cellNotes;
                return cellNotes.includes(number)
                  ? cellNotes.filter((note) => note !== number)
                  : [...cellNotes, number];
              })
            : row,
        ),
      );
      return;
    }

    if (board[rowIndex][columnIndex] === number) return;
    if (number !== Number(level.solution[rowIndex][columnIndex])) {
      setErrors((currentErrors) => currentErrors + 1);
    }

    const nextBoard = board.map((row) => [...row]);
    nextBoard[rowIndex][columnIndex] = number;
    setBoard(nextBoard);
    setNotes((currentNotes) =>
      currentNotes.map((row, currentRowIndex) =>
        currentRowIndex === rowIndex
          ? row.map((cellNotes, currentColumnIndex) =>
              currentColumnIndex === columnIndex ? [] : cellNotes,
            )
          : row,
      ),
    );
    if (
      nextBoard.every((row, rowNumber) =>
        row.every(
          (value, columnNumber) =>
            value === Number(level.solution[rowNumber][columnNumber]),
        ),
      )
    ) {
      setIsLevelComplete(true);
    }
  }

  function eraseSelectedCell() {
    const [rowIndex, columnIndex] = selectedCell;
    if (
      level.puzzle[rowIndex][columnIndex] !== "0" ||
      isLevelComplete ||
      isGameComplete
    ) {
      return;
    }

    setBoard((currentBoard) =>
      currentBoard.map((row, currentRowIndex) =>
        currentRowIndex === rowIndex
          ? row.map((value, currentColumnIndex) =>
              currentColumnIndex === columnIndex ? 0 : value,
            )
          : row,
      ),
    );
    setNotes((currentNotes) =>
      currentNotes.map((row, currentRowIndex) =>
        currentRowIndex === rowIndex
          ? row.map((cellNotes, currentColumnIndex) =>
              currentColumnIndex === columnIndex ? [] : cellNotes,
            )
          : row,
      ),
    );
  }

  if (isGameComplete) {
    return (
      <div className="activity-panel">
        <p className="activity-prompt">Les deux niveaux sont terminés !</p>
        <p className="activity-feedback" role="status">
          Nombre d’erreurs : {errors}
        </p>
      </div>
    );
  }

  return (
    <div className="activity-panel">
      <p className="activity-prompt">Complète chaque ligne, colonne et carré 3 × 3.</p>
      <p className="activity-hint">
        Niveau {level.name} · {81 - filledCount} cases à remplir · Erreurs : {errors}
      </p>
      <div aria-label="Grille de Sudoku" className="sudoku-board">
        {board.flatMap((row, rowIndex) =>
          row.map((value, columnIndex) => {
            const isGiven = level.puzzle[rowIndex][columnIndex] !== "0";
            const isSelected =
              selectedRow === rowIndex && selectedColumn === columnIndex;
            const isRelated =
              selectedRow === rowIndex || selectedColumn === columnIndex;
            const isSameNumber = selectedValue !== 0 && value === selectedValue;
            const isConflict = isConflicting(rowIndex, columnIndex);
            const isWrong =
              !isGiven &&
              value !== 0 &&
              value !== Number(level.solution[rowIndex][columnIndex]);
            const cellNotes = notes[rowIndex][columnIndex];

            return (
              <button
                aria-label={`Ligne ${rowIndex + 1}, colonne ${columnIndex + 1}${value ? `, ${value}` : ", vide"}`}
                className={[
                  "sudoku-cell",
                  isGiven && "is-given",
                  isRelated && "is-related",
                  isSameNumber && "is-same-number",
                  isSelected && "is-selected",
                  (isConflict || isWrong) && "is-conflict",
                  columnIndex === 2 || columnIndex === 5 ? "box-right" : "",
                  rowIndex === 2 || rowIndex === 5 ? "box-bottom" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                disabled={isLevelComplete}
                key={`${rowIndex}-${columnIndex}`}
                onClick={() => setSelectedCell([rowIndex, columnIndex])}
                type="button"
              >
                {value ? (
                  value
                ) : (
                  <span aria-hidden="true" className="sudoku-cell-notes">
                    {Array.from({ length: 9 }, (_, index) => index + 1).map(
                      (number) => (
                        <span key={number}>
                          {cellNotes.includes(number) ? number : ""}
                        </span>
                      ),
                    )}
                  </span>
                )}
              </button>
            );
          }),
        )}
      </div>
      <button
        aria-pressed={isDraftMode}
        className={`activity-button sudoku-mode-toggle${isDraftMode ? " is-active" : ""}`}
        disabled={isLevelComplete}
        onClick={() => setIsDraftMode((currentMode) => !currentMode)}
        type="button"
      >
        {isDraftMode ? "Brouillon activé" : "Activer le brouillon"}
      </button>
      <p className="activity-hint sudoku-mode-hint">
        {isDraftMode
          ? "Les chiffres ajoutés sont des notes ; reclique dessus pour les retirer."
          : "Sélectionne une case puis un chiffre."}
      </p>
      <div aria-label="Choisir un chiffre" className="sudoku-number-pad" role="group">
        {Array.from({ length: 9 }, (_, index) => index + 1).map((number) => (
          <button
            aria-label={`Inscrire ${number}`}
            disabled={
              isLevelComplete ||
              level.puzzle[selectedRow][selectedColumn] !== "0" ||
              (isDraftMode && board[selectedRow][selectedColumn] !== 0)
            }
            key={number}
            onClick={() => enterNumber(number)}
            type="button"
          >
            {number}
          </button>
        ))}
      </div>
      <button
        className="activity-button sudoku-erase"
        disabled={
          isLevelComplete ||
          level.puzzle[selectedRow][selectedColumn] !== "0" ||
          (board[selectedRow][selectedColumn] === 0 &&
            notes[selectedRow][selectedColumn].length === 0)
        }
        onClick={eraseSelectedCell}
        type="button"
      >
        Effacer la case
      </button>
      {isLevelComplete && (
        <p className="activity-feedback" role="status">
          {levelIndex === 0
            ? "Niveau facile réussi ! Le niveau intermédiaire arrive…"
            : "Bravo, sudoku terminé !"}
        </p>
      )}
    </div>
  );
}

function LoveLetter() {
  const [opened, setOpened] = useState(false);

  return (
    <div className={`love-letter${opened ? " is-open" : ""}`}>
      <div aria-hidden="true" className="snowfall">
        {Array.from({ length: 14 }, (_, index) => <span key={index}>✳</span>)}
      </div>
      {opened ? (
        <>
          <div aria-hidden="true" className="confetti">♥ ✦ ♥ ✧ ♥ ✦ ♥</div>
          <article>
            <p>Maé,</p>
            <p>
              Ça fera bientôt sept ans qu’on est ensemble. Je repense encore à
              notre premier rendez-vous sur le terrain de basket.
            </p>
            <p>
              Depuis, il y a eu Berlin, Vienne, les restos et plein de trucs
              qu’on est les seuls à trouver drôles. J’ai hâte de voir la suite
              avec toi.
            </p>
            <p>Je t’aime fort. Joyeux Noël, Maé.</p>
            <p className="letter-signoff">Je t’embrasse fort</p>
          </article>
        </>
      ) : (
        <button
          className="activity-button"
          onClick={() => setOpened(true)}
          type="button"
        >
          Ouvrir
        </button>
      )}
    </div>
  );
}

function ActivityContent({ day }) {
  switch (day) {
    case 1:
      return <CouponActivity message="Bon pour un massage de 15 minutes." />;
    case 2:
      return <MemoryGame />;
    case 3:
      return <CouponActivity message="Ce soir, c’est moi qui t’invite à l’entrecôte." />;
    case 4:
      return <FortuneWheel />;
    case 5:
      return <CouponActivity message="Une soirée jeux de société ou jeu vidéo. Tu choisis 👀" />;
    case 6:
      return <MotsFleches />;
    case 7:
      return (
        <AnswerQuiz
          answers={["basket"]}
          question="Où a eu lieu notre premier rendez-vous ?"
          solution="C’était sur un terrain de basket."
        />
      );
    case 8:
      return <BadabadaGame />;
    case 9:
      return <MovieQuiz />;
    case 10:
      return <Hangman />;
    case 11:
      return <CouponActivity message="Date à la maison pour nos 7 ans - 6 mois. Ce soir, je cuisine ce que tu veux, tu choisis le repas." />;
    case 12:
      return <DifferencesGame />;
    case 13:
      return <CouponActivity message="Je m’occupe d’une tâche ménagère de ton choix pendant une semaine." />;
    case 14:
      return <SudokuGame />;
    case 15:
      return <CouponActivity message="Tu choisis le resto, et je t’invite." />;
    case 16:
      return <MazeGame />;
    case 17:
      return <TrueFalseQuiz />;
    case 18:
      return <PhotoPuzzle />;
    case 19:
      return <SimonGame />;
    case 20:
      return <BlurryPhotoGuess />;
    case 21:
      return <CouponActivity message="Un deuxième bon pour un massage de 15 minutes." />;
    case 22:
      return <TimelineGame />;
    case 23:
      return <SusceptibleQuiz />;
    case 24:
      return <LoveLetter />;
    default:
      return null;
  }
}

export default function Activity({ day }) {
  const activity = ACTIVITIES[day - 1];
  if (!activity) return null;
  const hasActivityCard = activity.type === "Quiz" || activity.type === "Surprise";

  return (
    <section
      className={`activity-view activity-day-${day}${hasActivityCard ? " activity-card-view" : ""}${activity.type === "Bon" ? " activity-coupon-view" : ""}`}
    >
      <h1>{activity.title}</h1>
      <ActivityContent day={day} />
    </section>
  );
}
