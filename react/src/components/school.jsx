import React from 'react'
import Student from './student'
const School = () => {
    let students = [
        { id: 1, name: "yair", avgMark: 85, title: "" },
        { id: 2, name: "dani", avgMark: 72, title: "" },
        { id: 3, name: "netanel", avgMark: 95, title: "" }
    ]
    const handleExit=(student)=>{
       console.log("השער נפתח")
       const currentTime = new Date().toLocaleTimeString();
       console.log(`${studentName} יצא בשעה: ${currentTime}`);

    }


    return (
        <div>
        
            {students.map(student => (
                <Student key={student.id} student={student} exit={handleExit}/>
            ))}
        </div>
    )


}
export default School