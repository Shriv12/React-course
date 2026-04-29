import React from 'react'
import Login from './components/ContextAPI/Login'
import Profile from './components/ContextAPI/Profile'
import UserContextProvider from './context/UserContextProvider'

function ContextApi() {
  return (
    <UserContextProvider>
        <Login/>
        <Profile/>  
    </UserContextProvider>
  )
}

export default ContextApi