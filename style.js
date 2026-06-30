const bird = document.querySelector('.bird-png');
const game = document.querySelector('.background');


let birdTop = 200;
let gravity = 2.5;
setInterval(() => {
    if (isGameOver) return
    birdTop += gravity;
    bird.style.top = birdTop + 'px'
    if (birdTop > game.clientHeight - 10 || birdTop < -90) {
        gameOver()
    }

}, 20)


document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        birdTop = birdTop - 60;
    }
})
game.addEventListener('touchstart', (e) => {
   
    if (e.target === pauseBtn) {
          e.preventDefault();
        birdTop = birdTop - 60;
    }
});


game.addEventListener('click', (e) => {
    if (e.target === pauseBtn){
        birdTop = birdTop - 60;
    }
});

function createPipe() {
    const pipeTop = document.createElement('div');
    const pipeBottom = document.createElement('div');
    pipeTop.className = "pipe"
    pipeBottom.className = "pipe"

    let gap = 120;
    let gameHeight = game.clientHeight

    let maxHeight = gameHeight - gap - 50
    let topHeight = Math.random() * maxHeight + 50;
    let bottomHeight = maxHeight - topHeight - gap;
    pipeTop.style.height = topHeight + 'px';
    pipeBottom.style.height = bottomHeight + 'px';


    pipeTop.style.top = 0 + 'px';
    pipeBottom.style.bottom = 0 + 'px'
    game.append(pipeTop, pipeBottom)

    let pipeleft = game.clientWidth;
    pipeTop.style.left = pipeleft + "px";
    pipeBottom.style.left = pipeleft + "px";



    let move = setInterval(() => {
        pipeleft -= 2;
        pipeTop.style.left = pipeleft + "px";
        pipeBottom.style.left = pipeleft + "px";
        let birdRect = bird.getBoundingClientRect();
        let topRect = pipeTop.getBoundingClientRect();
        let bottomRect = pipeBottom.getBoundingClientRect();
        console.log(birdRect)
        if (
            birdRect.right > topRect.left + 15 &&
            birdRect.left < topRect.right &&
            (birdRect.top < topRect.bottom - 25 ||
                birdRect.bottom > bottomRect.top + 25)
        ) {
            gameOver()
            clearInterval(move)
        }

        if (pipeleft < -40) {
            pipeTop.remove()
            pipeBottom.remove()
            clearInterval(move)
        }


    }, 15)
}
createPipe()


setInterval(createPipe, 3000)
let isGameOver = false
function gameOver() {
    if (isGameOver) return
    isGameOver = true
    alert("Game Over!");

    location.reload();
}