import React, { useContext } from 'react'
import UserContext from '../../context/UserContext'

function Profile() {
    const {user} = useContext(UserContext)
    console.log(user);
    

    if(!user) return <div>user not logged</div>
  return (
    <div>Profile: {user.username}</div>
  )
}

export default Profile