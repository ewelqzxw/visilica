const wordList = ['яблоко', "картина", "мираж", "округ", "норма"];
let targetWord = '';
let guessLetters = [];
let attempsLeft = 10;

const attemps = document.getElementById('attemps');
const wordDisp = document.getElementById('word-display');

function StartGame() {
    targetWord = wordList[Math.floor(Math.random() * wordList.length)];
    guessLetters = [];
    attempsLeft = 10;
}

function CheckLetter(letter) {
    if (targetWord.includes(letter)){
        guessLetters.push(letter);
        console.log(guessLetters);
    } else {
        alert('Такой бувы нет в слове!');
        attempsLeft--
        if (attempsLeft === 0) {
            alert("Ты проиграл!")
            StartGame()
        }
    }
    DrawDisplay()
}

function DrawDisplay() {
    const display = 
    targetWord
        .split("")
        .map(char => (guessLetters.includes(char) ? char : "_"))
        .join(" ");

        wordDisp.textContent = display
}

document.addEventListener("keydown", (event) => {
  const letter = event.key.toLowerCase();

  CheckLetter(letter);
});

StartGame()
DrawDisplay()