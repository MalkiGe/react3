import React, { useState } from 'react'

const Color = () => {
    const [isDark, setIsDark] = useState(true)
    const handleChange = () => {
        setIsDark(!isDark)
    }
    return (

        <div>   
             <h1>{isDark ? "מצב כהה" : "מצב בהיר"}</h1>
            <button onClick={handleChange}>החלפת מצב</button>

        </div>
    )
}

export default Color