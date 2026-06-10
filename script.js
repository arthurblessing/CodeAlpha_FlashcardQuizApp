const flashcards = [
{
question:"What is HTML?",
answer:"HTML stands for HyperText Markup Language."
},
{
question:"What is CSS?",
answer:"CSS is used to style web pages."
},
{
question:"What is JavaScript?",
answer:"JavaScript adds interactivity to websites."
},
{
question:"What is GitHub?",
answer:"GitHub is a platform for hosting code repositories."
},
{
question:"What does URL mean?",
answer:"Uniform Resource Locator."
}
];

let currentCard = 0;

function loadCard(){
document.getElementById("question").innerText =
flashcards[currentCard].question;

document.getElementById("answer").innerText =
flashcards[currentCard].answer;

document.getElementById("answer").style.display = "none";
}

function showAnswer(){
document.getElementById("answer").style.display = "block";
}

function nextCard(){
currentCard++;

if(currentCard >= flashcards.length){
currentCard = 0;
}

loadCard();
}

function prevCard(){
currentCard--;

if(currentCard < 0){
currentCard = flashcards.length - 1;
}

loadCard();
}

loadCard();