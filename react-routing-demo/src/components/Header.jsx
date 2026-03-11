import React from 'react'
import { NavLink } from 'react-router'

function Header() {
  return (
    <div className="flex justify-between items-center px-10 bg-orange-300 m-1">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvghRPZGNv9BBGhuKvfv7HsmYQGmgNWDW3NA&s" alt="" width="60px" className="py-2" />
        <ul className="flex gap-10 text-xl text-blue-50 ">
            <li className='p-4 rounded-2xl hover:bg-blue-950 '><NavLink className={({isActive})=>isActive?"bg-blue-800 p-2 shadow-xl rounded-3xl":""} to="/">Home</NavLink></li>
            <li className='p-4 rounded-2xl hover:bg-blue-950 '><NavLink className={({isActive})=>isActive?"bg-blue-800 p-2 shadow-xl rounded-3xl":""} to="products">Products List</NavLink></li>
            <li className='p-4 rounded-2xl hover:bg-blue-950 '><NavLink className={({isActive})=>isActive?"bg-blue-800 p-2 shadow-xl rounded-3xl":""} to="contact">Contact Us</NavLink></li>
        </ul>
    </div>
  )
}

export default Header