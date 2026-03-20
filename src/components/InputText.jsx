import React from 'react'

const InputText = ({label, value, onChange}) => {
  return (
    <>
    <label>{label}</label>
    <input type="text" value={value} onChange={onChange} />
    </>
  )
}

export default InputText