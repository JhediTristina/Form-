import React from 'react'

export default function Input({
  id, 
  name, 
  value,
  onChange,
  error,
  label
}) {
    return (
      <div className="input-container">
      <label htmlFor="title">{label}</label>
      <input
        id={id}
        name={name}
        value={value}
        onChange={onChange}
       />
       <p className='error'>{error}</p>
    </div>
  )
}


