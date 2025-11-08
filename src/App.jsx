import { useEffect, useRef, useState } from "react";
import Confetti from "react-confetti";
import Die from "./components/Die";

export default function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());
  const buttonRef = useRef(null);

  const gameWon =
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value);

  useEffect(() => {
    {
      gameWon && buttonRef.current.focus();
    }
  }, [gameWon]);

  function generateAllNewDice() {
    const randomNumArr = Array.from({ length: 10 }, () => ({
      id: crypto.randomUUID(),
      value: Math.floor(Math.random() * 6) + 1,
      isHeld: false,
    }));

    return randomNumArr;
  }

  function rollDice() {
    setDice((prevDice) =>
      prevDice.map((item) =>
        item.isHeld
          ? item
          : { ...item, value: Math.floor(Math.random() * 6) + 1 }
      )
    );

    {
      gameWon && setDice(generateAllNewDice);
    }
  }

  function hold(id) {
    setDice((prevDice) =>
      prevDice.map((item) =>
        item.id === id ? { ...item, isHeld: !item.isHeld } : item
      )
    );
  }

  const diceElement = dice.map((die) => (
    <Die key={die.id} die={die} hold={hold} />
  ));

  return (
    <main>
      {gameWon && <Confetti />}
      <h1 className="title">{gameWon ? "You won!!" : "Tenzies"}</h1>
      <p className="instructions">
        {!gameWon &&
          `Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.`}
      </p>
      <div className="dice-container">{diceElement}</div>
      <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}
