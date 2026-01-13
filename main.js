function showAge(name, birthYear, currentYear) {
    let age = currentYear - birthYear;
    return name + ", Ваш возраст " + age;
}

let userName = prompt("Введите ваше имя:");
let birthYear = prompt("Введите год рождения:");
let currentYear = prompt("Введите нынешний год:");

let result = showAge(userName, birthYear, currentYear);

alert(result);


function randomNumber() {
    return Math.floor(Math.random() * 10) + 1;
}

function randomOperator() {
    let operators = ["+", "-", "*"];
    let index = Math.floor(Math.random() * operators.length);
    return operators[index];
}

let count = prompt("Сколько примеров вы хотите решить?");

for (let i = 1; i <= count; i++) {

    let num1 = randomNumber();
    let num2 = randomNumber();
    let operator = randomOperator();
    let correctAnswer;
      
       if (operator === "+") {
    } else if (operator === "-") {
        correctAnswer = num1 - num2;
    } else  {
        correctAnswer = num1 * num2;
    }

 
    let userAnswer = prompt(
        "Пример №" + i + ": " + num1 + " " + operator + " " + num2
    );

   
    if (userAnswer == correctAnswer) {
        alert("Ваш ответ верный - " + userAnswer);
    } else {
        alert(
            "Ваш ответ не верный - " + userAnswer +
            ". Правильный ответ - " + correctAnswer + "!"
        );
    }
}