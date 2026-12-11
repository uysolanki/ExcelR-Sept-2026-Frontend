const rockButtonElement=document.querySelector('#rock-btn')
const paperButtonElement=document.querySelector('#paper-btn')
const scissorsButtonElement=document.querySelector('#scissors-btn')
const refreshButtonElement=document.querySelector('#refresh-btn')
const autoplayButtonElement=document.querySelector('#auto-btn')


const movesParaElement=document.querySelector('#moves-para')
const resultsParaElement=document.querySelector('#results-para')
const scoresParaElement=document.querySelector('#scores-para')


rockButtonElement.addEventListener('click', ()=>playGame('Rock'))
paperButtonElement.addEventListener('click',()=>playGame('Paper'))
scissorsButtonElement.addEventListener('click',()=>playGame('Scissors'))
refreshButtonElement.addEventListener('click',refreshScoreboard)
autoplayButtonElement.addEventListener('click', autoplayMode)
 
var score=  JSON.parse(localStorage.getItem('myscore')) || {won:0,lost:0,tie:0}
function playGame(playerMove)
{
    const computerMove=generateComputerMove()
    

    let result=""

    switch(playerMove)
    {
        case "Rock" :
                        switch(computerMove)
                        {
                            case "Rock" : result="Tie";break;
                            case "Paper" : result="Lost";break;
                            case "Scissors" : result="Won";break;
                        }
        break;

        case "Paper" :
                        switch(computerMove)
                        {
                            case "Rock" : result="Won";break;
                            case "Paper" : result="Tie";break;
                            case "Scissors" : result="Lost";break;
                        }
        break;

        case "Scissors" :
                        switch(computerMove)
                        {
                            case "Rock" : result="Lost";break;
                            case "Paper" : result="Won";break;
                            case "Scissors" : result="Tie";break;
                        }
        break;
        }

        

        switch(result)
        {
            case "Lost": score.lost++; break;
            case "Won": score.won++; break;
            case "Tie": score.tie++; break;
        }

        localStorage.setItem('myscore', JSON.stringify(score))

       // movesParaElement.innerHTML=`Player Move : ${playerMove} | Computer Move :  ${computerMove} `
        movesParaElement.innerHTML=`Player Move : <img class="moves-img-sm" src="../../images/${playerMove.toLowerCase()}-emoji.png"/> | Computer Move :  <img class="moves-img-sm" src="../../images/${computerMove.toLowerCase()}-emoji.png"/> `

        resultsParaElement.innerHTML= `Result is ${result}`

        scoresParaElement.innerHTML =`Scoreboard Wins ${score.won}  Tie ${score.tie}   Loss ${score.lost}`
}




function generateComputerMove()
{
    let random=Math.random()    // 0 to 1
    if(random<=1/3)
        return "Rock"
    else  if(random>1/3 && random<2/3)
        return "Paper"
    else
        return "Scissors"

}

function refreshScoreboard()
{    
    alert('Scores Refreshed')
    score={won:0,lost:0,tie:0}
    scoresParaElement.innerHTML =`Scoreboard Wins ${score.won}  Tie ${score.tie}   Loss ${score.lost}`
    localStorage.removeItem('myscore')
}

let intervalId;
let flag=true
function autoplayMode()
{
    if(flag)
    {
        flag=false
        autoplayButtonElement.style.backgroundColor="green"
        autoplayButtonElement.textContent="Click to Turn OFF Autoplay Mode"
        intervalId=setInterval(
            ()=>{
                const computerGeneratedPlayerMove=generateComputerMove()
                playGame(computerGeneratedPlayerMove)
            },1000
        )
       
    }
    else
    {
        clearInterval(intervalId)
        flag=true
        autoplayButtonElement.style.backgroundColor="red"
        autoplayButtonElement.textContent="Click to Turn ON Autoplay Mode"
        
    }
}