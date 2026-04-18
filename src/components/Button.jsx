import React from 'react'

const Button = ({buttonText,textColor,bgColor,clickHandle,type}) => {
  return (
    <>
     <button className={`w-full py-2 flex justify-center items-center cursor-pointer rounded-md font-bold text-lg ${textColor} ${bgColor}`}  type={type}  onClick={clickHandle}>{buttonText}</button>
    </>
  )
}

export default Button
