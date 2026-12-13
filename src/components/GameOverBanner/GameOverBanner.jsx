import React from "react";

function GameOverBanner({ gameStatus, answer, numOfGuesses }) {
  if (gameStatus === "won") {
    return (
      <div className="happy banner">
        <p>
          <strong>Congratulations!</strong> Got it in
          <strong>&nbsp;{numOfGuesses} guesses</strong>
        </p>
      </div>
    );
  } else {
    return (
      <div className="sad banner">
        <p>
          <strong>Sorry!</strong> you're lame and the answer is
          <strong>&nbsp;{answer}</strong>
        </p>
      </div>
    );

  }
}

export default GameOverBanner;
