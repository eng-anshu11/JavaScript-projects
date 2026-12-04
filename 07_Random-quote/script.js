// const Random = Math.random()
const writeArea = document.querySelector('#quote-area')
const authors = document.querySelector('#author')
const butn = document.querySelector('#new-quote')



    const quotes = [
  {
    quote: "The future depends on what you do today.",
    author: "Mahatma Gandhi"
  },
  {
    quote: "It always seems impossible until it's done.",
    author: "Nelson Mandela"
  },
  {
    quote: "Stay hungry, stay foolish.",
    author: "Steve Jobs"
  },
  {
    quote: "Success is not final, failure is not fatal.",
    author: "Winston Churchill"
  },
  {
    quote: "The secret of getting ahead is getting started.",
    author: "Mark Twain"
  },
  {
    quote: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt"
  },
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    quote: "Dream big and dare to fail.",
    author: "Norman Vincent Peale"
  }
];


butn.addEventListener('click', function (){

 const randomIndex = Math.floor(Math.random() * quotes.length)
const randomQuote = quotes[randomIndex]

// console.log(randomQuote)

writeArea.textContent = randomQuote.quote
authors.textContent = randomQuote.author
})


console.log(writeArea)
console.log(authors)
console.log(butn)