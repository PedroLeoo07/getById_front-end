/* filepath: c:\Users\Aluno DS\Desktop\projectds1\src\components\Games.tsx */
'use client';
import { useState, useEffect } from 'react';
import style from './game.module.css';

export default function Games() {
  return (
    <section className="games-section">
      <h1 className="games-title">🎮 Central de Jogos</h1>
      <div className="games-grid">
        <MemoryGame />
        <GuessNumberGame />
        <QuizGame />
      </div>
    </section>
  );
}

// Jogo da Memória
function MemoryGame() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [score, setScore] = useState(0);

  const emojis = ['🎮', '🎯', '🎲', '🃏', '🎪', '🎨', '🎭', '🎸'];

  const initializeGame = () => {
    const shuffled = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setScore(0);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setMatched([...matched, ...newFlipped]);
        setScore(score + 10);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  return (
    <div className="game-card">
      <h3 className="game-title">🧠 Jogo da Memória</h3>
      <div className="game-area">
        <div className="game-score">Pontos: {score}</div>
        <div className="memory-grid">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`memory-card ${flipped.includes(index) || matched.includes(index) ? 'flipped' : ''}`}
              onClick={() => handleCardClick(index)}
            >
              {(flipped.includes(index) || matched.includes(index)) ? card : '❓'}
            </div>
          ))}
        </div>
        <button className="game-button" onClick={initializeGame}>
          🔄 Reiniciar
        </button>
      </div>
    </div>
  );
}

// Jogo de Adivinhação
function GuessNumberGame() {
  const [targetNumber, setTargetNumber] = useState(0);
  const [guess, setGuess] = useState('');
  const [hint, setHint] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  const startNewGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setHint('Adivinhe um número entre 1 e 100!');
    setAttempts(0);
    setGameWon(false);
  };

  useEffect(() => {
    startNewGame();
  }, []);

  const handleGuess = () => {
    const num = parseInt(guess);
    if (isNaN(num)) return;

    setAttempts(attempts + 1);

    if (num === targetNumber) {
      setHint(`🎉 Parabéns! Você acertou em ${attempts + 1} tentativas!`);
      setGameWon(true);
    } else if (num < targetNumber) {
      setHint('📈 Muito baixo! Tente um número maior.');
    } else {
      setHint('📉 Muito alto! Tente um número menor.');
    }
    setGuess('');
  };

  return (
    <div className="game-card">
      <h3 className="game-title">🎯 Adivinhe o Número</h3>
      <div className="game-area">
        <div className="game-score">Tentativas: {attempts}</div>
        <input
          type="number"
          className="guess-input"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Digite um número"
          disabled={gameWon}
        />
        <button 
          className="game-button" 
          onClick={handleGuess}
          disabled={gameWon || !guess}
        >
          🎲 Tentar
        </button>
        <div className="guess-hint">{hint}</div>
        {gameWon && (
          <button className="game-button" onClick={startNewGame}>
            🔄 Novo Jogo
          </button>
        )}
      </div>
    </div>
  );
}

// Quiz Game
function QuizGame() {
  const questions = [
    {
      question: "Qual é a capital do Brasil?",
      options: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
      correct: 2
    },
    {
      question: "Quanto é 7 x 8?",
      options: ["54", "56", "58", "52"],
      correct: 1
    },
    {
      question: "Qual é o maior planeta do sistema solar?",
      options: ["Terra", "Marte", "Júpiter", "Saturno"],
      correct: 2
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const handleAnswer = (answerIndex) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 10);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setGameFinished(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameFinished(false);
  };

  if (gameFinished) {
    return (
      <div className="game-card">
        <h3 className="game-title">🧠 Quiz</h3>
        <div className="game-area">
          <div className="game-score">Pontuação Final: {score}/{questions.length * 10}</div>
          <div style={{ margin: '1rem 0', fontSize: '1.1rem' }}>
            {score === questions.length * 10 ? '🏆 Perfeito!' : 
             score >= questions.length * 7 ? '👏 Muito bom!' : 
             '💪 Continue praticando!'}
          </div>
          <button className="game-button" onClick={resetQuiz}>
            🔄 Jogar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-card">
      <h3 className="game-title">🧠 Quiz</h3>
      <div className="game-area">
        <div className="game-score">Pontos: {score} | Pergunta {currentQuestion + 1}/{questions.length}</div>
        <div className="quiz-question">
          {questions[currentQuestion].question}
        </div>
        <div className="quiz-options">
          {questions[currentQuestion].options.map((option, index) => (
            <div
              key={index}
              className={`quiz-option ${
                showResult
                  ? index === questions[currentQuestion].correct
                    ? 'correct'
                    : index === selectedAnswer
                    ? 'incorrect'
                    : ''
                  : ''
              }`}
              onClick={() => handleAnswer(index)}
            >
              {option}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}