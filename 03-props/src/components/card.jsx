import React from 'react'

const Card = (props) => {
  return (
    <div className="card">
        <img src={props.img} alt="user" />
        <h1>{props.user}</h1>
        <p>Software Engineer</p>
        <button>View Profile</button>
      </div>
  )
}

export default Card