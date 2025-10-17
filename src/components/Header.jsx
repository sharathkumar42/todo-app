import React, { useContext } from 'react'
import { UserContext } from '../App'

const Header = () => {

  let {user : {name}} = useContext(UserContext)
  return (
    <header>
      <h1>Todo List</h1>
      <p style={{backgroundColor: "black", width: "30px", height: "30px", textAlign: "center", borderRadius: "50%"}}>{name.slice(0,1)}</p>
    </header>
  )
}

export default Header