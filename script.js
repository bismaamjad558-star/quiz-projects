var quizDb = [
    {
        question: "Q1: What is the full form of HTML?",
        opt1: "Hyper Text Markup Language",
        opt2: "Hyper To My Land",
        opt3: "Hello To My Laptop",
        opt4: "Hyper Text Mean Language",
        correct: "opt1"
    },
    {
        question: "Q2: What is the full form of CSS?",
        opt1: "Cascading Style Sheet",
        opt2: "Came Something",
        opt3: "Cover Style Sheet",
        opt4: "Cascading Sort Sheet",
        correct: "opt1"
    },
    {
        question: "Q3: What is the full form of JAVA?",
        opt1: "Javascript",
        opt2: "JAVA",
        opt3: "Jsonscript",
        opt4: "Javasheet",
        correct: "opt2"
    },
    {
        question: "Q4: Which is not a programming language?",
        opt1: "C++",
        opt2: "Java",
        opt3: "English",
        opt4: "CSS",
        correct: "opt3"
    },
    {
        question: "Q5: Java is used for?",
        opt1: "Frontend Web Development",
        opt2: "Backend Web Development",
        opt3: "Both",
        opt4: "None",
        correct: "opt3"
    }
];

var ques = document.querySelector("#ques");
var op1 = document.querySelector("#op1");
var op2 = document.querySelector("#op2");
var op3 = document.querySelector("#op3");
var op4 = document.querySelector("#op4");
var similar = document.querySelectorAll(".similar");
var btn = document.querySelector("#btn");
var result = document.querySelector("#result");

var count = 0;
var score = 0;

function setter(){
    ques.innerText = quizDb[count].question;
    op1.innerText = quizDb[count].opt1;
    op2.innerText = quizDb[count].opt2;
    op3.innerText = quizDb[count].opt3;
    op4.innerText = quizDb[count].opt4;
}

setter();

function selectMcq(){
    var store;
    similar.forEach((e)=>{
        if(e.checked){
            store = e.id;
        }
    });
    return store;
}

btn.addEventListener("click", ()=>{

    var answer = selectMcq();

    if(!answer){
        result.innerText = "Please select an option";
        return;
    }

    if(answer === quizDb[count].correct){
        score++;
    }

    count++;

    if(count < quizDb.length){
        setter();

        similar.forEach((e)=>{
            e.checked = false;
        });

        result.innerText = "";
    }
    else{
        result.innerText = `Quiz Completed! Your Score: ${score}/${quizDb.length}`;
        btn.disabled = true;
    }
});