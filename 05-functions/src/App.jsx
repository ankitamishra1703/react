import React from 'react'

const App = () => {
  return (
    <div>
      <input onChange={(e)=>{alert(e.target.value)}}
      type="text" placeholder='Enter your name' />
      
    </div>
  )
}

export default App