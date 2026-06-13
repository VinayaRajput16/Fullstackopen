/* eslint-disable no-unused-vars */
import React from 'react'
import Part from './Part.jsx'

function Content(props) {
    const part = props.course.parts;
    console.log("content:", props)
    return (
        <>
            <Part part={part[0].name} exercise={part[0].exercises}/>
            <Part part={part[1].name} exercise={part[1].exercises}/>
            <Part part={part[2].name} exercise={part[2].exercises}/>
        </>
    )
}

export default Content;