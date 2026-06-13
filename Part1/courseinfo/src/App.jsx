/* eslint-disable no-unused-vars */
import React from 'react'
import Header from './components/Header'
import Content from './components/Content'
import Footer from './components/Footer'

const App = () => {
 const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (
    <div>
      <Header course={course} /> {/*Header component */}

      {/* Content component */}
      <Content course={course} /> 

      {/* Footer component */}
      <Footer course={course} />
      
    </div>
  )
}

export default App;