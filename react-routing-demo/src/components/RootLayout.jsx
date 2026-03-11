import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router'
import Footer from './Footer'

function RootLayout() {
  return (
    <div>
        <Header />
        <div className='min-h-screen bg-yellow-100 p-5'>
            <Outlet />
        </div>
        <Footer />
    </div>
  )
}


export default RootLayout