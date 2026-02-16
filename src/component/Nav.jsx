import React from 'react'
import AboutUs from './AboutUs'

const Navbar = () => {
  return (
    <nav className='
      flex
      justify-between
      items-center
      py-5
      px-12
      text-white
      text-md
      relative
      z-15
    '>
      <div >
        <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/site-logo-white.svg" />
      </div>
      <div>
        <ul className='
          flex
          gap-2
        '>
          <li className='text-green-500'>Home</li>
          <li className='hover:text-green-500'><a href="AboutUs.jsx"></a>About us</li>
          <li className='hover:text-green-500'>Our work</li>
          <li className='hover:text-green-500'>Stories</li>
          <li className='hover:text-green-500'>Contact</li>
        </ul>
      </div>
      <div className=''>
        <button className='
        bg-white
        text-black
        px-7
        py-3
        text-lg
        rounded-sm
        hover:bg-green-500
        '>Donate</button>
      </div>
    </nav>
  )
}

export default Navbar