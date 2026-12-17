import React from 'react'

const Button1 = ({text,handleClick}) => {
  return (
    <button onClick={handleClick}>{text}</button>
  )
}

export default Button1