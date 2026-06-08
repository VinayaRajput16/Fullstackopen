/* eslint-disable no-unused-vars */
import React from 'react'
import Header from './components/Header'
import Content from './components/Content'
import Footer from './components/Footer'

const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    <div>
      <Header course={course} /> {/*Header component */}

      <Content parts={[part1, part2, part3]} exercises={[exercises1, exercises2, exercises3]} /> {/* Content component */}

      {/* Footer component */}
      <Footer total={exercises1 + exercises2 + exercises3} />
      
    </div>
  )
}

export default App;