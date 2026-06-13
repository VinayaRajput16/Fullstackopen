/* eslint-disable no-unused-vars */
import React from 'react'

function Footer(props) {
  const part = props.course.parts;
  const total = part[0].exercises + part[1].exercises + part[2].exercises;
  return (
    <div> Number of exercises {total} </div>
  )
}

export default Footer;