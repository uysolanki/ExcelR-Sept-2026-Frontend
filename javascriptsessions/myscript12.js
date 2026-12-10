let counter=0

const incrementButtonElement=document.querySelector('#increment-btn')
// const redClassElement=document.querySelectorAll('.red')
// const allHeadingElement=document.querySelectorAll('h1')

//console.log(incrementButtonElement)
// incrementButtonElement.addEventListener('click', increment)

// function increment()
// {
//     counter+=1
//     console.log(counter)
// }



incrementButtonElement.addEventListener('click', ()=>{
    counter+=2
    console.log(counter)
})

const intervalId=setInterval(      //executes single time after specified time interval
display,1000
)

function display()
{
    console.log("Java Script Programming")
}

incrementButtonElement.addEventListener('click', ()=>{
    clearInterval(intervalId)
})


setInterval(      //executes single time after specified time interval
()=>{
    console.log("Java + React")
},1000
)