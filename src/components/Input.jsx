import React from 'react'
import { useId } from 'react'
const Input=React.forwardRef(function Input({label,placeholder,classes,type},ref){
    const inputId=useId()
  return (
    <div className='flex flex-col gap-1'>
    <label htmlFor={inputId} className='text-purple-800'>{label}</label>
    <input ref={ref} required className={`${classes} border-black border-2`} type={type} placeholder={placeholder} id={inputId}/>
    </div>
  )
})

export default Input
