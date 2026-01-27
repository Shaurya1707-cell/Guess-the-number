const number = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkguess() {
  const guess = Number(document.getElementById("guessedinput").value);
  const message = document.getElementById("message");

 
  if (!guess || guess < 1 || guess > 100) {
    message.innerHTML = "🚫 Please enter a valid number between 1 and 100";
    return;
  }


  attempts++;

  if (attempts === 4 && guess !== number) {
    document.querySelector(".ans").innerHTML =
      "Oops! Correct Number was " + number + ". You are out of attempts!";
    message.innerHTML = "Game Over! Refresh to play again 🔄";
    return;
  }


  if (guess === number) {
    message.innerHTML = `🎉 Congratulations! You guessed it in ${attempts} attempts!
    Please refresh the page 🔄`;
    return;
  }

  if (guess < number) {
    message.innerHTML =
      "📉 Too low! Attempts left = " + (5 - attempts);
  }

  else {
    message.innerHTML =
      "📈 Too high! Attempts left = " + (5 - attempts);
  }


  let score = (5 - attempts) * 10;
  document.querySelector(".score").innerHTML =
    "Your score is " + score;
}
