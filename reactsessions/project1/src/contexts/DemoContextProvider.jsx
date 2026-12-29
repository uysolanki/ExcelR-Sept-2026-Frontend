import React, { useState } from "react";
import DemoContext from "./DemoContext";


function DemoContextProvider({children}) 
{

    const [user,setUser]= useState({username:'Alice',password:'Alice123'})
    const car="Audi"
    const bike="Kawasaki Ninja"
    const fruit="Apple"

    let sharedDate={user,car,bike}

    return (
   
   <DemoContext.Provider value={sharedDate}>		
    {children}
   </DemoContext.Provider>
  )



}

export default DemoContextProvider