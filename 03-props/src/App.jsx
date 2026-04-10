import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <div className="parent">
      <Card user='Ankita' img='https://plus.unsplash.com/premium_photo-1764533873501-bee26e5ea0f6?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDgyfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D.jpg'/>
      <Card user='Sujit' img='https://images.unsplash.com/photo-1770701195265-8af0dc148446?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE1MHxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8'/>
      <Card user='Mrigz' img='https://images.unsplash.com/photo-1768036479455-661413d98892?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE3NXxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8'/>
    </div>
  )
}

export default App