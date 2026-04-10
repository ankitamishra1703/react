import React from 'react'

const App = () => {

  const user = {
    name: 'Ankita Mishra',
    age: 25,
    city: 'Assam'
  }
  localStorage.clear()
  localStorage.setItem('user', JSON.stringify(user))
  const usera = JSON.parse(localStorage.getItem('user'))
  console.log(usera)

  return (
    <div>App</div>
  )
}

export default App