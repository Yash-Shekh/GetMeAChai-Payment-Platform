import React from 'react'

const Footer = () => {
  return (
    <div className='bg-gray-950 text-white flex flex-col md:flex-row justify-around items-center px-15 py-5 gap-5 text-center'>
        <p>CopyRight &copy; {new Date().getFullYear()} | All Rights Reserved</p>
      <p>Get Me A Chai | Fund Your Project With Us</p>
    </div>
  )
}

export default Footer
