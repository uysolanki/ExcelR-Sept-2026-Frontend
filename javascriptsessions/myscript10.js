let toggle=true
function follow()
{
    const subscribeButtonElement=document.getElementById("subsribe-btn");
    if(toggle)
    {
    subscribeButtonElement.textContent="Subscribed"
    subscribeButtonElement.style.backgroundColor="red"
    toggle=false
    }
    else
    {
    subscribeButtonElement.textContent="Subscribe"
    subscribeButtonElement.style.backgroundColor="green"   
    toggle=true
    }
}

window.follow = follow;


//toggle
//true