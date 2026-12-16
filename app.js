let gameSeq=[];
let userSeq=[];
let btns = ["yellow" , "green", "purple", "red"];
let started=false;
let level =0;
let highScore=0;

let h2 = document.querySelector("h2");
document.addEventListener("keypress" ,()=>{
    setTimeout(()=>{
        if(!started)
        {
            started=true;
            levelUp();
        }
    },400);
    
});

function btnFlash(btn)
{
    btn.classList.add("flash");
    setTimeout(()=>
    {
        btn.classList.remove("flash");
    }, 500);
}
function userFlash(btn)
{
    btn.classList.add("userflash");
    setTimeout(()=>
    {
        btn.classList.remove("userflash");
    }, 400);
}

function levelUp()
{
    level++;
    userSeq=[];
    h2.innerText=`Level ${level}`;

    let random = Math.floor(Math.random() * 3);
    let randColor = btns[random];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    btnFlash(randBtn);
}
function checkAns(idx)
{
    if(userSeq[idx] === gameSeq[idx])
    {
        if(userSeq.length == gameSeq.length)
        {
            setTimeout(levelUp, 1000);
        }
    }
    else
    {
        h2.innerHTML= `Game Over! <b>Your Score was ${level}</b> <br>Press any key to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(()=>{
            document.querySelector("body").style.backgroundColor="white";
        }, 300);

        highestScore();
        reset();
    }
}

function btnPress()
{
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length -1);
}

let allBtns = document.querySelectorAll(".btn")
for(btn of allBtns)
{
    btn.addEventListener("click" , btnPress);
}

function reset()
{
    started =false;
    gameSeq =[];
    userSeq=[];
    level =0;
}
function highestScore()
{
    h3=document.querySelector("h3");
    highScore = Math.max(level , highScore);
    h3.innerText=`Highest Score: ${highScore}`;
}