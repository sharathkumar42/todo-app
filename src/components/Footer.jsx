import React from 'react'
import { UserContext } from '../App'

const Footer = () => {

  let date = new Date()

  return (
    <footer>
      <UserContext.Consumer>
        {
          ({user}) => {
            return (
              <h2>{user.name} - &copy;{date.getFullYear()}</h2>
            )
          }
        }
      </UserContext.Consumer>
    </footer>  
  )
}

export default Footer