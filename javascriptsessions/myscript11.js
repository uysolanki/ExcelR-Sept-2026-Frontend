let toggle=true
function follow()
{
    const subscribeButtonElement=document.getElementById("subsribe-btn");

    const headingList=document.getElementsByTagName('h1')

    const redClass=document.getElementsByClassName('red')
    toggle? ( ()=>{
    subscribeButtonElement.textContent="Subscribed"
    // subscribeButtonElement.style.backgroundColor="red"
    // subscribeButtonElement.style.setProperty('background-color','red')
    //subscribeButtonElement.classList.add('subscribed')
    toggle=false
})():
    ( ()=>{
    subscribeButtonElement.textContent="Subscribe"
   // subscribeButtonElement.style.backgroundColor="green"   
   //subscribeButtonElement.style.setProperty('background-color','green')
   // subscribeButtonElement.classList.add('unsubscribed')
    toggle=true
})();
}

window.follow = follow;


//toggle
//true