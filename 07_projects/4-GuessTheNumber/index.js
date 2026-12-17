let randomNumber = parseInt(Math.random() * 100 + 1);
// console.log(randomNumber);
let prevGuess = [];
let numGuess = 1;


const remainingGuess = document.querySelector('.lastResult')
const guessSlot = document.querySelector('.guesses')
const startOver = document.querySelector('.resultParas')
const value = document.querySelector('.lowOrHi')

const userInput = document.querySelector('#guessField')
const submit = document.querySelector('#subt')
const p = document.createElement('p')

let playGame = true;
if(playGame){
    submit.addEventListener('click', function(e){
        e.preventDefault();
        const guess = parseInt(userInput.value)
        // console.log(guess);
        validationCheck(guess);
    })
}

function validationCheck(guess){
    if(isNaN(guess)){
        alert('Please Enter a Valid Number')
    } else if(guess < 1){
        alert('Please Enter a number more than 1')
    } else if(guess > 100){
        alert('Please Enter a number less than 100')
    } else{
        prevGuess.push(guess);
        if(numGuess === 11){
            displayGuess(guess)
            displayMessage(`Game Over. Random number was ${randomNumber}`)
            endGame();
        } else {
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

function checkGuess(guess){
    if(guess === randomNumber){
        displayMessage(`You guessed it right`);
        endGame();
    } else if(guess < randomNumber){
        displayMessage(`Number is Too Low`)
    } else if(guess > randomNumber){
        displayMessage(`Number is Too High`)
    }
}

function displayGuess(guess){
    userInput.value = ''
    guessSlot.innerHTML += `${guess}, `;
    numGuess++;
    remainingGuess.innerHTML = `${10 - prevGuess.length}`
}

function displayMessage(message){
    value.innerHTML = `<h2>${message}</h2>`;
}

function endGame(){
    userInput.value = '';
    userInput.setAttribute('disabled', '')
    p.classList.add('button')
    p.innerHTML = `<h2 id = "newGame">Start New Game</h2>`
    startOver.appendChild(p)
    playGame = false;
    newGame()
}

function newGame(){
    const newGameBtn = document.querySelector('#newGame');
    newGameBtn.addEventListener('click', function(){
        randomNumber = parseInt(Math.random() * 100 + 1);
        prevGuess = [];
        numGuess = 1;
        guessSlot.innerHTML = '';
        value.innerHTML = '';
        remainingGuess.innerHTML = `${11 - numGuess} `;
        userInput.removeAttribute('disabled');
        startOver.removeChild(p);

        playGame = true;
    })
}