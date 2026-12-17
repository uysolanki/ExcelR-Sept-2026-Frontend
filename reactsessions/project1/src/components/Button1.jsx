import React from 'react'

const Button1 = ({text,handleClick,mcolor}) => {
  return (
    <button style={{backgroundColor:mcolor}}onClick={handleClick}>{text}</button>
  )
}

export default Button1