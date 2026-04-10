import React, {useState} from 'react'

const App = () => {
  const [user, setfirst] = useState({name:"Ankita",age:20})
  const update=()=>{
    const neww = {...user}
    neww.name="Mriganka"
    neww.age=25

    setfirst(neww)
  }
  return (
    <div>
      <h1>{user.name}-{user.age}</h1>
      <button onClick={update}>Update name and age</button>
    </div>
  )
}

export default App