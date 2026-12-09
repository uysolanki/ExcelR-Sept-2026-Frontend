function follow()
{
    const subscribeButtonElement=document.getElementById("subsribe-btn");
    if(subscribeButtonElement.textContent=="Subscribe")
    {
    subscribeButtonElement.textContent="Subscribed"
    subscribeButtonElement.style.backgroundColor="red"
    }
    else
    {
    subscribeButtonElement.textContent="Subscribe"
    subscribeButtonElement.style.backgroundColor="green"   
    }
}

window.follow = follow;