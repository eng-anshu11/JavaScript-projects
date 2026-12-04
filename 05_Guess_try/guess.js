let  RandomNum = Math.floor(Math.random() * 50) + 1
// console.log(RandomNum)


const submitBtn = document.querySelector('#sub')
const Input = document.querySelector('#submm')
const guess = document.querySelector('#guess')

const previousGuess = document.querySelector('.previousGuess')
const remainingGuess = document.querySelector('.results')
const lowOrHig = document.querySelector('.lowOrHigh')

const startDiv = document.querySelector('.para01')

const createP = document.createElement('p')

let guessStore = []
let numOfGuess = 1

let gameRun = true

if (gameRun) {
    submitBtn.addEventListener('click', function (e) {
        e.preventDefault()
        const userInputs = parseInt(Input.value)
        // console.log(userInput)
        validGuess(userInputs)
    })
}

function validGuess(userInputs) {
    if (isNaN(userInputs)) {
        alert("Please Enter a Valid Number")
    } else if (userInputs < 1) {
        alert("Please Enter a Number Greater than 1")
    } else if (userInputs > 50) {
        alert("Please Enter a Number less than 50")
    } else {
        guessStore.push(userInputs)
        if (numOfGuess === 10) {
            numOfGuess++;
            displayGuess(userInputs)
            displayMessage(`Game Over Random Number was ${RandomNum}`)
            endGame()
        } else {
            displayGuess(userInputs)
            checkGuess(userInputs)
        }
    }
}


function checkGuess(userInputs) {
    if (userInputs === RandomNum) {
        displayMessage(`You Guessed right`)
        endGame()
    } else if (userInputs < RandomNum) {
        displayMessage(`Your guess is tooo Low`)
    } else if (userInputs > RandomNum) {
        displayMessage(`Your guess tooo High`)
    }
}



function displayGuess(userInputs) {
    Input.value = ""
    previousGuess.innerHTML += ` ${userInputs},`
    numOfGuess++;
    remainingGuess.innerHTML = `${11 - numOfGuess}`
}

function displayMessage(message) {
    lowOrHig.innerHTML = `<h2>${message}</h2>`
}

function endGame() {
    Input.value = ''
    Input.setAttribute('disabled', '')
    createP.innerHTML = `<button type= "button" id="newGamme">start new game</button>`
    startDiv.appendChild(createP)
    gameRun = false;
    newGame()
}

function newGame() {
    const newGame = document.querySelector('#newGamme')
    newGame.addEventListener('click',function (e) {
        RandomNum = Math.floor(Math.random() * 50) + 1
        guessStore = []
        numOfGuess = 1

        previousGuess.innerHTML = ""
        remainingGuess.innerHTML = "10"
        lowOrHig.innerHTML = ""

        Input.removeAttribute('disabled')
        startDiv.removeChild(createP)

        gameRun = true
    })
}