import React from 'react'
import { useState } from 'react'

const App = () => {
const [first, setfirst] = useState(10)
function handleClick(){
  setfirst(first + 1)
}
  return (
    <div>
      <h1>{first}</h1>
      <button onClick={handleClick}>Click me</button>
    </div>
  )
}

export default App