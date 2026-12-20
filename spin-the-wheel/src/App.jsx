
import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");

  const [participants, setParticipants] = useState([
    "Person 1",
    "Person 2",
    "Person 3",
    "Person 4",
  ]);

  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState("");

  const colors = [
    "#0A3325",
    "#88E7C9",
    "#0E4433",
    "#88E7C8",
    "#0A3325",
    "#67E0B9",
    "#0E4433",
    "#45D9AA",
  ];

  const getParticipantColor = (index) => {
    if (
      participants.length > 1 &&
      participants.length % 2 !== 0 &&
      index === participants.length - 1
    ) {
      return "#21A179";
    }

    return colors[index % colors.length];
  };

  // Add participant
  const addParticipant = () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      alert("Please enter a name!");
      return;
    }

    if (
      participants.some(
        (person) =>
          person.toLowerCase() === trimmedName.toLowerCase()
      )
    ) {
      alert("This participant already exists!");
      return;
    }

    setParticipants([...participants, trimmedName]);
    setName("");
    setWinner("");
  };

  // Remove participant
  const removeParticipant = (index) => {
    setParticipants(
      participants.filter((_, i) => i !== index)
    );

    setWinner("");
  };

  // Reset wheel
  const resetWheel = () => {
    setParticipants([]);
    setName("");
    setWinner("");
    setRotation(0);
  };

  // Spin wheel and select random winner
  const spinWheel = () => {
    if (participants.length < 2 || isSpinning) {
      return;
    }

    setWinner("");
    setIsSpinning(true);

    const total = participants.length;
    const sectorAngle = 360 / total;

    // Select random winner
    const winnerIndex = Math.floor(Math.random() * total);

    // Find center of selected sector
    const winnerAngle =
      winnerIndex * sectorAngle + sectorAngle / 2;

    // Align selected sector with top pointer
    const targetAngle = (360 - winnerAngle) % 360;

    const currentAngle = ((rotation % 360) + 360) % 360;

    const extraRotation =
      (targetAngle - currentAngle + 360) % 360;

    // Add multiple full rotations
    const newRotation =
      rotation + 6 * 360 + extraRotation;

    setRotation(newRotation);

    // Display winner after animation
    setTimeout(() => {
      setIsSpinning(false);
      setWinner(participants[winnerIndex]);
    }, 5200);
  };

  // Wheel gradient
  const wheelGradient = participants.length
    ? `conic-gradient(${participants
        .map((person, index) => {
          const start = (index / participants.length) * 360;
          const end =
            ((index + 1) / participants.length) * 360;

          return `${getParticipantColor(index)} ${start}deg ${end}deg`;
        })
        .join(", ")})`
    : "#d9eee6";

  // Wheel labels
  const getWheelLabels = () => {
    const total = participants.length;

    return participants.map((person, index) => {
      const angle =
        (index * 360) / total + 180 / total;

      return {
        name: person,
        angle: angle,
      };
    });
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>🎡 Spin The Wheel</h2>
        <span>Random Name Picker</span>
      </nav>

      <main className="container">
        <section className="heading">
          <h1>Who will be the lucky one?</h1>
          <p>
            Add participants and spin the wheel to pick a random winner!
          </p>
        </section>

        <div className="main-content">

          {/* Wheel Section */}
          <div className="wheel-section">
            <div className="wheel-pointer">▼</div>

            <div
              className="wheel"
              style={{
                background: wheelGradient,
                transform: `rotate(${rotation}deg)`,
              }}
            >
              {getWheelLabels().map((person, index) => (
                <div
                  className="wheel-label"
                  key={index}
                  style={{
                    transform: `rotate(${person.angle}deg)`,
                  }}
                >
                  <span>{person.name}</span>
                </div>
              ))}

              <div className="wheel-center">🎡</div>
            </div>

            <button
              className="spin-button"
              onClick={spinWheel}
              disabled={isSpinning || participants.length < 2}
            >
              {isSpinning ? "SPINNING..." : "SPIN"}
            </button>

            {winner && (
              <div className="winner-box">
                <h2>🎉 Congratulations!</h2>
                <p>Winner: <strong>{winner}</strong></p>
              </div>
            )}

            {participants.length < 2 && (
              <p className="empty-message">
                Add at least 2 participants to spin.
              </p>
            )}
          </div>

          {/* Participants Section */}
          <div className="participants-section">
            <h2>Participants</h2>

            <p>
              Total participants: {participants.length}
            </p>

            <div className="input-group">
              <input
                type="text"
                placeholder="Enter participant name"
                value={name}
                disabled={isSpinning}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    addParticipant();
                  }
                }}
              />

              <button
                onClick={addParticipant}
                disabled={isSpinning}
              >
                ADD
              </button>
            </div>

            <div className="participant-list">
              {participants.map((person, index) => (
                <div className="participant" key={index}>
                  <span>
                    <span
                      className="color-dot"
                      style={{
                        background: getParticipantColor(index),
                      }}
                    />
                    {person}
                  </span>

                  <button
                    className="remove-button"
                    onClick={() => removeParticipant(index)}
                    disabled={isSpinning}
                  >
                    ✕
                  </button>
                </div>
              ))}

              {participants.length === 0 && (
                <p className="empty-message">
                  No participants added yet.
                </p>
              )}
            </div>

            <button
              className="reset-button"
              onClick={resetWheel}
              disabled={isSpinning}
            >
              Reset Wheel
            </button>
          </div>
        </div>
      </main>
      <footer className="footer">
  <div className="footer-content">
    <img
      src="/logo.webp.png"
      alt="Rathore's Bird Logo"
      className="footer-logo"
    />

    <p className="footer-tagline">
      Rathore's - Crafting Your Digital Identity.
    </p>
  </div>
</footer>
    </div>
  );
}

export default App;
