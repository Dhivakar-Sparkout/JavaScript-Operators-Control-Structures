const readline = require('readline').createInterface({
    input:process.stdin,
    output:process.stdout
})

const secretNumber =Math.floor(Math.random()*20)+1;
let attempts = 0;

console.log("Welcome to Number Guessing game!")
console.log("Guess a number beween 1 and 20")

function guessNumber(){
    readline.question("Enter your guess: ",(input)=>{
    let guess = Number(input);
    attempts++;

    if(isNaN(guess) || guess<1 || guess>20){
        console.log("Invalid input! Please enter a number between 1 and 20")
        guessNumber();
    }
    else if(guess === secretNumber){
        console.log(`Correct! you guessed in ${attempts} attempts.` );
        readline.close();
    }
    else if(guess < secretNumber){
        console.log("Too low! try again");
        guessNumber();
    }
    else{
        console.log("Too high! try again.");
        guessNumber();
    }
})
}

guessNumber()