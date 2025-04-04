let secretNumber;
let maxNumber = 10;
let lives = 5;

function setDifficulty() {
    maxNumber = parseInt(document.getElementById("difficulty").value);
    lives = maxNumber === 10 ? 5 : maxNumber === 50 ? 7 : 10; 
    document.getElementById("rangeText").textContent = `I'm thinking of a number between 1 and ${maxNumber}.`;
    document.getElementById("lives").textContent = lives;
    startGame();
}

function startGame() {
    secretNumber = Math.floor(Math.random() * maxNumber) + 1;
    document.getElementById("message").textContent = "";
    document.getElementById("guessInput").value = "";
    document.getElementById("restartBtn").style.display = "none";
    document.getElementById("lives").textContent = lives;
}

function checkGuess() {
    let userGuess = document.getElementById("guessInput").value;
    let message = document.getElementById("message");

    if (!userGuess || userGuess < 1 || userGuess > maxNumber) {
        message.textContent = "❌ Enter a number between 1 and " + maxNumber;
        message.style.color = "red";
        return;
    }

    userGuess = parseInt(userGuess);

    if (userGuess === secretNumber) {
        message.textContent = "🎉 You got it! The number was " + secretNumber;
        message.style.color = "green";
        document.getElementById("correctSound").play();
        document.getElementById("restartBtn").style.display = "inline-block";
    } else {
        lives--;
        document.getElementById("lives").textContent = lives;
        document.getElementById("wrongSound").play();

        if (lives === 0) {
            message.textContent = "💀 Game Over! The number was " + secretNumber;
            message.style.color = "red";
            document.getElementById("restartBtn").style.display = "inline-block";
        } else {
            let distance = Math.abs(secretNumber - userGuess);
            let hint = distance <= 3 ? "🔥 You're very close!" : distance <= 7 ? "😅 Almost there!" : "🥶 Too far!";
            message.textContent = userGuess < secretNumber ? `📈 Too low! ${hint}` : `📉 Too high! ${hint}`;
            message.style.color = userGuess < secretNumber ? "blue" : "orange";
        }
    }
}

function restartGame() {
    setDifficulty();
}

setDifficulty();
