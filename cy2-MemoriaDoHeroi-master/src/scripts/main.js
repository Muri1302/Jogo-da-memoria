let cart = new CardManager (urlBuilder);
let board = new BoardManager ("board", 50, card);

let menu = document.getElementById('menu');
let select = document.getElementById('numcards');
let start = document.getElementById('start');

for (let i = 4; i <= 10 ; i += 2){
    let n = i*i

    let op = document.createElement('option');

    op.value=n;
    op.innerHTML=n;

    select.appendChild(op)
}

start.addEventListener('click', () => {
    menu.classList.add('hidden')
    board.node.classList.remove('hidden')
    board.fill(select.value);
});
board.node.addEventListener('click' , () => {
    if(board.check()){
        setTimeout(() => {
            menu.classList.remove('hiddem');
            board.node.classList.add('hidden');
        },    2000);
        }
});