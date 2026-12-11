const rockButtonElement=document.querySelector('#rock-btn')
const paperButtonElement=document.querySelector('#paper-btn')
const scissorsButtonElement=document.querySelector('#scissors-btn')

const movesParaElement=document.querySelector('#moves-para')
const resultsParaElement=document.querySelector('#results-para')
const scoresParaElement=document.querySelector('#scores-para')


rockButtonElement.addEventListener('click', ()=>playGame('Rock'))
paperButtonElement.addEventListener('click',()=>playGame('Paper'))
scissorsButtonElement.addEventListener('click',()=>playGame('Scissors'))

    let won=0
    let lost=0
    let tie=0
    
    const score={won,lost,tie}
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