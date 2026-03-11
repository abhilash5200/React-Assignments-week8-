import React, { use } from 'react'
import { useContext } from 'react'
import { CounterContext } from '../contexts/CounterContext'
import { UserContext } from '../contexts/UserContext'
// import { useRef } from 'react'


function A() {
  // let inputRef= useRef(null)

  let { counter1, changeCounter1 } = useContext(CounterContext)
  let { user, updateUser } = useContext(UserContext)

  // console.log("component A rendered")
  // useEffect(()=>{
  //   inputRef.current.focus()
  // },[])

  return (
    <div className='text-center shadow-2xl p-10'>
        <p className='text-3xl'>Component A</p>

        <p className='text-2xl mt-10'>Counter1: {counter1}</p>
        <button 
          onClick={changeCounter1} 
          className='bg-blue-500 text-white px-4 py-2 rounded mt-4'>
          Increment Counter
        </button>
       

        <hr className='my-6' />

        <p>Name: {user.name}</p>
        <p>Age: {user.age}</p>
        <p>Email: {user.email}</p>

        <button
          onClick={() => updateUser("name", "Reddy")}
          className='bg-green-500 text-white px-4 py-2 rounded mt-4'>
          Change Name
        </button>
    </div>
  )
}

export default A