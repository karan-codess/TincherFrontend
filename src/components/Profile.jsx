import React from 'react'
import EditProfile from './EditProfile'
import { useSelector } from 'react-redux'

const Profile = () => {
  const user=useSelector((store)=>store.user)
  // console.log(user)
  return (
    <div>
      <h1>Profile</h1>
    {user && <EditProfile data={user}/>}
    </div>
  )
}

export default Profile