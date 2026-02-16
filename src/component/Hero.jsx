import React from 'react'
import Navbar from './Nav'

const Hero = () => {
  return (
    
      <section className='
      bg-[url("https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-bg.jpg")]
      h-screen
      bg-cover
      bg-center
      relative
      w-screen
      overflow-hidden
      '>
         <div className='
        absolute
        inset-0
        bg-black/50
        '></div>
        <Navbar />
    
        <div className='relative
        z-15
       md:text-white
        mx-auto
        gap-2
        max-w-6xl
        flex
        flex-col
        items-center
        mt-20
        text-red-400
        '> 
            <h1 className='
              text-7xl
              font-bold
            '>Empowering Change, One</h1>
            <h1 className='
              text-7xl
              font-bold
            '> Step at a Time</h1>
            <p className='text-2xl font-semibold'>Every small act of kindness creates a ripple of positive change.</p>
                <p className='text-2xl font-semibold'> Join us in making a difference lives together.</p>
            <button className='
        bg-green-500
        text-white
        px-7
        py-3
        text-lg
        rounded-sm

       
        '>Donate</button>
        </div>
      </section> 
  )
}

export default Hero