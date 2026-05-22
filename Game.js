let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorepara=document.querySelector("#user-score");
const compScorepara=document.querySelector("#comp-score");

const winSound = new Audio("win.wav");
const loseSound = new Audio("lose.wav");
const drawSound = new Audio("draw.wav");



const gencomchoice=()=>{
const options=["stone","paper","scissor"];
const randomIdx=Math.floor(Math.random()*3);
return options[randomIdx];
};

const drawGame=()=>{
  
    msg.innerText="Game is draw please Try Again!";
    msg.style.backgroundColor="yellow";
    msg.style.color="black";1
    drawSound.play();
};

const showuserWin=(userWin, userchoice ,compchoice)=>{
    if(userWin){
      userScore++;
      userScorepara.innerText=userScore;
        msg.innerText= `You Win! your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="Green";
        msg.style.Color="white";
         winSound.play();
    } else {
       compScore++;
       compScorepara.innerText=compScore;
        msg.innerText=`You Lose!  ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor="Red";
        msg.style.color="white";
         loseSound.play();
        
    }
};

const playGame=(userchoice)=>{
    console.log("userchoice=", userchoice);
    // Genrate comp-choice
    const compchoice= gencomchoice();
    console.log("compchoice=", compchoice);

    if(userchoice === compchoice){
        drawGame();
    }else{
        let userWin=true;
        if(userchoice==="stone"){
            //paper , scissor
            userWin=compchoice==="paper" ? false : true;
        }else if(userchoice="paper"){
            userWin=compchoice==="scissor" ? false: true;

        }else {
            userWin=compchoice==="stone" ? false : true;
        }
        showuserWin(userWin,userchoice,compchoice);
    }

};





choices.forEach((choice) => {
    
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        
        playGame(userchoice); 
        


    });
    
});