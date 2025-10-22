import React from 'react'

const student = ({student}) => {
  return (
    <div>
        <h2>{student.name}</h2>
        <p>Average Mark: {student.avgMark}</p>
        <p>Title: {student.title}</p>
    </div>
  )
}

export default student