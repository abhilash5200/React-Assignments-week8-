import React from 'react'
import { useContext } from 'react'
import { CounterContext } from '../contexts/CounterContext'
import { UserContext } from '../contexts/UserContext'
import {useTest} from '../store/Teststore.js'

function B() {

  const y = useTest((state)=>state.y)
  const incrementY = useTest((state)=>state.incrementY)

  let { counter1, changeCounter1 } = useContext(CounterContext)
  let { user, updateUser } = useContext(UserContext)

  console.log("component B rendered")

  return (
    <div className='text-center shadow-2xl p-10'>
        <p className='text-3xl'>Component B</p>

        <p>Y : {y}</p>

        <button
          onClick={incrementY}
          className='bg-green-500 text-white px-4 py-2 rounded mt-4'>
          Increment Y
        </button>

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
          onClick={() => updateUser("age", user.age + 1)}
          className='bg-purple-500 text-white px-4 py-2 rounded mt-4'>
          Increase Age
        </button>
        
    </div>
  )
}

export default B