import React from 'react'
import { Link } from 'react-router-dom'

const navbar = () => {
  return (
    <div classname='nav'>
        <h3>Ankita</h3>
        <div>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
        </div>
    </div>
  )
}

export default navbar