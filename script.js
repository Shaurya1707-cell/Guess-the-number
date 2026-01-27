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


if (attempts >= 5 && guess !== number) {
  document.querySelector(".ans").innerHTML =
    " Correct Number was " + number;

  message.innerHTML =
    "💀 Game Over! Restarting in 3 seconds...";

  document.querySelector(".score").innerHTML =
    "Your score is 0";

  setTimeout(() => {
    location.reload();
  }, 3000);


  if (guess === number) {


  message.innerHTML =
    `🎉 Correct! You guessed it in ${attempts} attempts.
     🏆 Score: ${score}
     Restarting in 3 seconds...`;

  document.querySelector(".score").innerHTML =
    "Your score is " + score;

  setTimeout(() => {
    location.reload();
  }, 3000);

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
}
   if (attempts >= 5 )
   {
       let score = (5 - attempts) * 10;
    document.querySelector(".score").innerHTML =
    "Your score is " + score;
   }



