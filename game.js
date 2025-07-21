const trivia = [
    {
        question: "What is the capital of Edo State?", 
        options: ["Awka","Damaturu","Benin","Calabar"],
        answer: "Benin"
    },
    {
        question: "What is the capital of Lagos State?", 
        options: ["Ibadan","Akure","Makurdi","Ikeja"],
        answer: "Ikeja"
    },
    {
        question: "What is the capital of Ogun State?", 
        options: ["Uyo","Abeokuta","Abuja","Lokoja"],
        answer: "Abeokuta"
    }  
];
let questionNumber = 0;
let score = 0;
let outcome = document.getElementById("outcome");
function upload() {
    let display = trivia[questionNumber];
    document.getElementById("paragraph").innerText = display.question; 

    const allButtons = document.querySelectorAll(".options");
    allButtons.forEach((button,i) => {
        button.innerText = display.options[i];
        button.value = display.options[i];
        button.disabled = false;
    });

    document.getElementById("outcome").innerText = "";
    document.getElementById("score").innerText = `Score: ${score}`;
}
document.getElementById("score").innerText = `Score: ${score}`;
function pick(button) {
   const correct = trivia[questionNumber].answer;
   const chosen = button.value;

   if (chosen === correct) {
    score ++;
    outcome.innerText = `You are correct!`;
   }else{
    outcome.innerText =`Wrong. The correct answer is ${correct}.`;
   }; 

   document.querySelectorAll(".options").forEach(button =>{
   button.disabled = true;
   document.getElementById("score").innerText = `Score: ${score}`;
  });

setTimeout(() => {
    questionNumber++;
    if (questionNumber < trivia.length) {
        upload();
    }else{
        endgame();
    }
}, 2000);

}
function endgame() {
    document.getElementById("paragraph").innerText =`Game Over`
    outcome.innerText = `Your total score is ${score}/ ${trivia.length}`;
    document.getElementById("score").innerText = "";
    outcome.style.color = "blue";
}

function restart(params) {
    score = 0;
    questionNumber = 0;
    upload();
}
window.onload = upload;