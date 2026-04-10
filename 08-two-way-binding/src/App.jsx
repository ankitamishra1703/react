import React, {useState} from 'react'

const App = () => {

  const[title,setTitle] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Form Submitted by',title);

    setTitle('')
  }

  return (
    <div>
      <form onSubmit={(e) => {
        handleSubmit(e)
        }}>
        Input: <input type="text" 
        name="name" 
        value={title}
        onChange={(e) => {setTitle(e.target.value);}}
        />
        <button >Submit</button>
      </form>
    </div>
  )
}

export default App