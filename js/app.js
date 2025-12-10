//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.

let board;
let turn;
let winner;
let tie;

const squereEls = document.querySelectorAll('.sqr');
const messageEl = document.querySelector('#message');
const winnigCombos = [
    [ 0, 1, 2],
    [ 3, 4, 5],
    [ 6, 7, 8],
    [ 0, 3, 6],
    [ 1, 4, 7],
    [ 2, 5, 8],
    [ 0, 4, 8],
    [ 2, 4, 6],
]
//console.log(messageEl)
 function init() {
    board = ['', '', '', '', '', '', '', '', ''];
    turn = 'X';
    winner = false;
    tie = false;
    render();
 }

//console.log(init())

function render() {
  updateBoard();
  updateMessage();
}

function updateBoard() {
    board.forEach((value, index) => {
    squereEls[index].textContent = value;
    });
};

function updateMessage() {
    if (!winner && !tie) {
        messageEl.textContent = `It's ${turn} turn!`
    } 
    if (!winner && tie) {
        messageEl.textContent = `Tie!`
    } 
    else {
        messageEl.textContent = `${turn} won!`
    }
}

function handleClick(event) {
    squereIndex() = event.target.id;
};

squereEls.forEach((squere) => {
        squere.addEventListener('click', handleClick)
});


    


    