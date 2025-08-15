import React from 'react'
import Header from '../commponent/HeaderCommponent'
import Footer from '../commponent/Footer'
import GeminiPage from '../pages/chatbot/GeminiPage'
import { Outlet } from 'react-router-dom'

export default function Applayout() {
  return (
    <div>
      <Header/>
      <Outlet/>
      <div className="chatbot" style={{position: 'fixed', bottom: '0', right: '0', zIndex: 1000}}>
        <GeminiPage />
      </div>
      <Footer/>
    </div>
  )
}
