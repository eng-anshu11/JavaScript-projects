let randomNumber = parseInt(Math.random() * 100 + 1)

const submit = document.querySelector('#subt')
const userInput = document.querySelector('#guessField')

const PreviousGuesses = document.querySelector('.guesses')
const Remaining = document.querySelector('.lastResult')
const startOver = document.querySelector('.resultParas')
const lowOrHi = document.querySelector('.lowOrHi')


const parag = document.createElement('p')

let preGuess = []                     // user submited value store and show in a array taki user same guess na kre
let numGuess = 1                     // how many num guesses user are guess kyuki uske pass sirf 10 slot hai ager 10 complete hogya to user ko block taki aage wo g

let playGame = true                       //  playGame krne ke liye allow karega

if (playGame) {
    submit.addEventListener('click', function (e) {
        e.preventDefault()
        const guess = parseInt(userInput.value)                  // guess value not in integear only number 
        console.log(guess)
        validateGuess(guess)                       // pass to next validate
    })
}

function validateGuess(guess) {                        // actual me value hai ya nhi and 1 0r 100 ke bich hai ya nhi
    if (isNaN(guess)) {
        alert('pls enter a valid number')
    } else if (guess < 1) {
        alert('pls enter a number more than 1')
    } else if (guess > 100) {
        alert('pls enter a number less than 100')
    } else {
        preGuess.push(guess)       // previous guess push in array[]
        if (numGuess === 10) {
            displayGuess(guess)
            numGuess++;
            displayMessage(`Game Over .Random number was ${randomNumber}`)
            endGame()
        } else {
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess) {                           // validate ko check ki random num match hai ya nhi or low hai ya high hai    match to bolo you win the match
    if (guess === randomNumber) {
        displayMessage(`You guessed it right!`)
        endGame()
    } else if (guess < randomNumber) {
        displayMessage(`Your Number is TOOO low`)
    } else  if (guess > randomNumber) {
        displayMessage(`You Number is TOOO high`)
    }
}

function displayGuess(guess) {                                // value clean karega aage next value lena hai or Guess Array[] or guess Remaining ko UPDATE krega
    userInput.value = ''                                     // empty update
    PreviousGuesses.innerHTML += ` ${guess} ,`                 // push karte ja rha hai      [] in array 
    numGuess++;                                            // numGuess 1 hai ye badhega bhi
    Remaining.innerHTML = `${11 - numGuess}`             // remaining minus bhi to hoga 10 bacha hai then 9 then 8
}

function displayMessage(message) {                           // directly interact with dom
    lowOrHi.innerHTML = `<h2>${message}</h2>`              // paragraph asitis message pass kar do
}


function endGame() {
    userInput.value = '';                              //value clean empty
    userInput.setAttribute('disabled', '')                  // aur value add na kr paye
    parag.classList.add('button')                                   // behave like  buttom aur hmne isme class add kr diya hai
    parag.innerHTML = `<h2 id="newGame">Start new Game</h2>`;   // paragraph me h2 create
    startOver.appendChild(parag)                                  // pragraph available  
    playGame = false                                       // play game false yani end krna padega 
    newGame();
}

function newGame() {
    const newGameButton = document.querySelector('#newGame')
    newGameButton.addEventListener('click', function(e) {                 // new button pe eventlistner
        randomNumber = parseInt(Math.random() * 100 + 1)                //random num generate
        preGuess = []                                              // preGuess remove - empty
        numGuess = 1                                              // 1 guess le rahe hai 
        PreviousGuesses.innerHTML = ''                         // prev empty
        Remaining.innerHTML = `${11 - numGuess}`
        userInput.removeAttribute('disabled')                     // disabled attribute Remove
        startOver.removeChild(parag);                        // paraggraph removed

        playGame = true
    })
}