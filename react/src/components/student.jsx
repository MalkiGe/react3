import React from 'react'

const Student = ({student, exit}) => {
  
  let title = "";
  if (student.avgMark > 90) {
    title = "תלמיד מצטיין";
  } 
  else if (student.avgMark < 60) {
    title = "טעון שיפור";
  }
  return (
    <div>
        <h2>{student.name}</h2>
        <p>Average Mark: {student.avgMark}</p>
        {title && <p><strong>{title}</strong></p>}
        <button onClick={()=>exit(student)}>יציאה מהבית ספר</button>
    </div>
  )
}

export default Student