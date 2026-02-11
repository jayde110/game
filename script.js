// Game variables
let score = 0;
let level = 1;
let time = 30;
let timerInterval;
let clicks = 0;
let selectedFoods = [];
const gameWidth = 780;
const gameHeight = 380;

// Food data
const foods = [
    {name:'Apple', type:'healthy', points:2, emoji:'🍎'},
    {name:'Banana', type:'healthy', points:2, emoji:'🍌'},
    {name:'Broccoli', type:'healthy', points:3, emoji:'🥦'},
    {name:'Carrot', type:'healthy', points:2, emoji:'🥕'},
    {name:'Orange', type:'healthy', points:2, emoji:'🍊'},
    {name:'Cucumber', type:'healthy', points:1, emoji:'🥒'},
    {name:'Candy', type:'unhealthy', points:-2, emoji:'🍬'},
    {name:'Chips', type:'unhealthy', points:-2, emoji:'🍟'},
    {name:'Soda', type:'unhealthy', points:-3, emoji:'🥤'},
    {name:'Cake', type:'unhealthy', points:-3, emoji:'🍰'},
    {name:'Burger', type:'unhealthy', points:-3, emoji:'🍔'},
    {name:'Fries', type:'unhealthy', points:-2, emoji:'🍟'}
];

let targetHealthy = 0;
let targetUnhealthy = 0;

const gameContainer = document.getElementById('gameContainer');
const playAgainBtn = document.getElementById('playAgain');

// Generate food buttons at random positions
function generateButtons() {
    gameContainer.innerHTML = '';
    foods.forEach(food => {
        const btn = document.createElement('button');
        btn.className = 'food-button';
        btn.innerHTML = `${food.emoji} ${food.name}`;
        btn.style.left = Math.floor(Math.random()*(gameWidth-80)) + 'px';
        btn.style.top = Math.floor(Math.random()*(gameHeight-50)) + 'px';
        btn.onclick = () => selectFood(food);
        gameContainer.appendChild(btn);
    });
}

// Start game
function startGame() {
    score = 0;
    level = 1;
    time = 30;
    clicks = 0;
    selectedFoods = [];
    document.getElementById('score').innerText = `Score: ${score}`;
    document.getElementById('level').innerText = `Level: ${level}`;
    document.getElementById('timer').innerText = `Time: ${time}s`;
    document.getElementById('message').innerText = '';
    playAgainBtn.style.display = 'none';
    gameContainer.style.display = 'block';

    targetHealthy = Math.floor(Math.random()*2)+2;
    targetUnhealthy = Math.floor(Math.random()*2);
    document.getElementById('goal').innerText = `Goal: ${targetHealthy} Healthy, ${targetUnhealthy} Unhealthy`;

    generateButtons();
    startTimer();
}

// Timer
function startTimer() {
    timerInterval = setInterval(() => {
        time--;
        document.getElementById('timer').innerText = `Time: ${time}s`;
        if(time <= 0){
            clearInterval(timerInterval);
            endGame();
        }
    }, 1000);
}

// Select food
function selectFood(food){
    if(time <= 0) return;
    clicks++;
    selectedFoods.push(food);

    const messageDiv = document.getElementById('message');
    const scoreDiv = document.getElementById('score');
    const levelDiv = document.getElementById('level');
    const correctSound = document.getElementById('correctSound');
    const wrongSound = document.getElementById('wrongSound');

    score += food.points;
    scoreDiv.innerText = `Score: ${score}`;

    messageDiv.style.transform = 'scale(1.2)';
    setTimeout(()=>{messageDiv.style.transform='scale(1)';},200);

    if(food.type==='healthy'){
        messageDiv.innerHTML = `Good choice! ${food.name} is healthy! 😄`;
        messageDiv.style.backgroundColor = '#90ee90';
        correctSound.play();
    } else {
        messageDiv.innerHTML = `Oops! ${food.name} is unhealthy! ⚠️`;
        messageDiv.style.backgroundColor = '#ff6347';
        wrongSound.play();
    }

    level = Math.floor(score/5)+1;
    levelDiv.innerText = `Level: ${level}`;

    // Reposition clicked button randomly
    const btns = document.getElementsByClassName('food-button');
    for(let btn of btns){
        if(btn.innerText.includes(food.name)){
            btn.style.left = Math.floor(Math.random()*(gameWidth-80)) + 'px';
            btn.style.top = Math.floor(Math.random()*(gameHeight-50)) + 'px';
        }
    }
}

// Confetti effect
function confetti() {
    for(let i=0;i<100;i++){
        const conf = document.createElement('div');
        conf.className = 'confetti';
        conf.style.backgroundColor = `hsl(${Math.random()*360},100%,50%)`;
        conf.style.left = Math.random()*gameContainer.clientWidth + 'px';
        conf.style.top = '0px';
        conf.style.width = Math.random()*10+5+'px';
        conf.style.height = conf.style.width;
        gameContainer.appendChild(conf);

        let fall = setInterval(()=>{
            let top = parseFloat(conf.style.top);
            if(top>gameContainer.clientHeight){
                gameContainer.removeChild(conf);
                clearInterval(fall);
            } else{
                conf.style.top = top + Math.random()*5 + 2 + 'px';
            }
        },20);
    }
}

// End game
function endGame(){
    const messageDiv = document.getElementById('message');
    const healthyCount = selectedFoods.filter(f=>f.type==='healthy').length;
    const unhealthyCount = selectedFoods.filter(f=>f.type==='unhealthy').length;

    if(clicks<2){
        messageDiv.innerHTML = `You need to select more than one food! Try again!`;
    } else if(healthyCount >= targetHealthy && unhealthyCount <= targetUnhealthy){
        messageDiv.innerHTML = `🎉 Balanced Plate! Well done! Final Score: ${score}`;
        confetti();
    } else if(unhealthyCount > targetUnhealthy){
        messageDiv.innerHTML = `⚠️ Too Junky! Final Score: ${score}`;
    } else {
        messageDiv.innerHTML = `🥦 Underfilled Plate! Final Score: ${score}`;
    }

    playAgainBtn.style.display = 'inline-block';
    gameContainer.style.display = 'none';
}

playAgainBtn.onclick = () => startGame();

// Start automatically
startGame();


