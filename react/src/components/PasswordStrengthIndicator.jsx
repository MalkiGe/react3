import React, { useState } from 'react'

function PasswordStrengthIndicator() {
    const [typeOfPassword, setTypeOfPassword] = useState("")

    const handleChangePass = (e) => {
        const passwordLength = e.target.value.length
        if (passwordLength === 0) {
            setTypeOfPassword("")
        }
        else if (passwordLength < 6) {
            setTypeOfPassword("סיסמא חלשה")
        }
        else if (passwordLength < 10) {
            setTypeOfPassword("סיסמא בינונית")
        }
        else {
            setTypeOfPassword("סיסמא חזקה!!")
        }

    }

    return (
        <div>
            <input placeholder='הכנס סיסמא' type="text" onChange={handleChangePass} />
            <h1>{typeOfPassword}</h1>
        </div>
    )
}

export default PasswordStrengthIndicator