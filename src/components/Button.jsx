import React from 'react'

function Button({children,classes,type}) {
  return (
    <button className={`${classes} w-full cursor-pointer  rounded-xl py-2 px-2`} type={type}>{children}</button>
  )
}

export default Button
