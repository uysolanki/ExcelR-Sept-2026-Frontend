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

