import React from 'react'

const App = () => {

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Form Submitted');
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        input: <input type="text" name="name" />
        <button >Submit</button>
      </form>
    </div>
  )
}

export default App