import React from 'react'
const Events = () => {
  const handleChange= (e)=>{
    console.log(e.target.value)
  }
const handleSubmit= (e)=>{
    event.preventDefault();
    
    alert("הטופס נשלח בהצלחה")
}
    return (
        <>
     <form onSubmit={handleSubmit}>
        <input type="text" onChange={handleChange}/>
        <button  type='submit'>שלח </button>

     </form>
     
        </>
    )
}


export default Events
