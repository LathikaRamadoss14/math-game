let randomNumber;
let randomNumber2;
let sum;

const firstNumber = document.getElementById("firstrNumber");
const secondNumber = document.getElementById("secondNumber");
const userInput = document.getElementById("userInput");
const checkButton = document.getElementById("checkButton");
const restartButton = document.getElementById("restartButton");
const gameResult =  document.getElementById("gameResult");

function display()
{
    randomNumber = Math.ceil(Math.random()*100);
    randomNumber2 = Math.ceil(Math.random()*100);
    sum = randomNumber + randomNumber2;

    firstNumber.textContent = randomNumber;
    secondNumber.textContent = randomNumber2;
    userInput.textContent = ' ';
    userInput.focus();
    gameResult.textContent = ' ';
}
display();

function check()
{
    inputValue = parseInt(userInput.value);

    if(inputValue==sum)
    {
        gameResult.textContent = "Congratulations! you got it right";
        gameResult.style.background = "#028a0f";
        gameResult.style.color = "#ffff";
        gameResult.style.textAlign = "center";
    }
    else{
        gameResult.textContent = "Please , Try again";
        gameResult.style.background = "#1e217c";
        gameResult.style.color = "#ffff";
        gameResult.style.textAlign = "center";
    }
}

checkButton.addEventListener('click',check);
restartButton.addEventListener('click',display);