import React from 'react'
import { useContext } from 'react'
import { CounterContext } from '../contexts/CounterContext'
import {useTest} from '../store/Teststore.js'

function C() {

  const x=useTest((state)=>state.x)
  const incrementX=useTest((state)=>state.incrementX)

  let {counter1, changeCounter1}=useContext(CounterContext)

  console.log('component C rendered')

  return (
    <div className='text-center shadow-2xl p-10'>
        <p className='text-3xl'>Component C</p>

        <p>X : {x}</p>

        <button 
          onClick={incrementX} 
          className='bg-green-500 text-white px-4 py-2 rounded mt-4'>
          Increment X
        </button>

        <p className='text-2xl mt-10'>Counter1: {counter1}</p>

        <button 
          onClick={changeCounter1} 
          className='bg-blue-500 text-white px-4 py-2 rounded mt-4'>
          Increment Counter
        </button>
    </div>
  )
}

export default C