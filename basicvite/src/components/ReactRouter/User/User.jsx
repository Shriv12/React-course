import { useParams } from "react-router-dom"
function User() {

  const {userId} = useParams()
  return (
    <div className='py-6 bg-orange-500 text-3xl text-black text-center'>User: {userId}</div>
  )
}

export default User