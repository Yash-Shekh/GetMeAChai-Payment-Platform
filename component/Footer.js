import React from 'react'

const Footer = () => {
  return (
    <div className='bg-gray-950 h-[9vh] text-white flex justify-around items-center px-15'>
        <p>CopyRight &copy; {new Date().getFullYear()} | All Rights Reserved</p>
      <p>Get Me A Chai | Fund Your Project With Us</p>
    </div>
  )
}

export default Footer
