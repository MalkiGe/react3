import React from 'react'
import Student from './student'
const school = () => {
    let students = [
        { id: 1, name: "yair", avgMark: 85, title: "" },
        { id: 2, name: "dani", avgMark: 72, title: "" },
        { id: 3, name: "netanel", avgMark: 95, title: "" }
    ]
let num=5


    return (
        <div>
        
            {students.map(student => (
                <Student key={student.id} student={student} />
            ))}
        </div>
    )


}
export default school