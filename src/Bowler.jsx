import { useState } from "react";

export default function Bowler() {
  const [bowls, setBowls] = useState(0);
  const [singles, setSingles] = useState(0);
  const [four, setFour] = useState(0);
  const [six, setSix] = useState(0);
  const [dot, setDot] = useState(0);
  const [white, setWhite] = useState(0);
  const [noball, setNoball] = useState(0);

  const handleBowls = () => {
    if (bowls < 6) {
      const updateBowl = bowls + 1;
      setBowls(updateBowl);
    }
  };

  return (
    <div>
      <h1>Player: Bangla Bowler</h1>
      {bowls === 6 && <p>One Over</p>}
      <h3>Bowls: {bowls}</h3>
      <button onClick={handleBowls}>Singles</button>
      <button>Four</button>
      <button>Six</button>
      <button>Dot</button>
      <button>White</button>
      <button>No Ball</button>
    </div>
  );
}
