const number= Math.floor(Math.random()*100)+1;
// console.log(number);
let attempts=0;
function checkguess(){
    const guess= Number(document.getElementById("guessedinput").value);
    const message= Number(document.getElementById('message'))
    attempts++;


    if(attempts>5){
      document.querySelector(".ans").innerHTML= "Correct Number was  "+number+"  you are out of attempts";
      alert="Please REFRESH THE PAGE TO START THE NEXT ROUND";
      return;
    }
if (!guess||guess<1||guess>100){
    document.querySelector("#message").innerHTML= "🚫 Please enter a valid number between 0 to 100";
    document.querySelector(".ans").innerHTML= "Correct Number was"+number;

}
else if(guess===number){
  document.querySelector("#message").innerHTML= `🎉 Congratulations! You guessed it in ${attempts} attempts!
  PLEASE refresh the page`  
  return; 
}
else if (guess < number) {
  document.querySelector("#message").innerHTML= "📉 Too low! Try again. Attempts left= " + (5-attempts);
  } 
  else {
    document.querySelector("#message").innerHTML= "📈 Too high! Try again. Attempts left= " +(5-attempts);
  }
  let i=0
  i= guess+i;
  score= i/10;
  document.querySelector(".score").innerHTML="Your score is " + score;
}