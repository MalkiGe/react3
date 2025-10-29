import React, { useState } from 'react'

function Mail() {
    const [name, setName]= useState("")
    const handleName=(e)=>
    {
          setName(e.target.value)
    }
    const [mail, setMail]= useState("")
    const handleMail=(e)=>
    {
            setMail(e.target.value)
    }
  return (
    <div>
        <input placeholder='הכנס שם' type="text" onBlur={handleName}/>
        <input placeholder='הכנס מייל' type="mail" onBlur={handleMail}/>
        <h1> {name} </h1>
        <h1> {mail} </h1>
    </div>
  )
}

export default Mail