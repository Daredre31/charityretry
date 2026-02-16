import React from 'react'

const Impact = () => {
  return (
    <div className='grand-parent'>
        <div  className='first-parent grid grid-cols-2 p-10'>
      <div className='p-10 flex flex-col gap-6'>
        <h4>Our Impact</h4>
        <h1 className='text-5xl text-green-950 font-semibold'>The impact we have made in our community</h1>
      </div>
      <div className='mt-20'>
        <p>We have made a significant impact in our community through our non-profit organization. 
          By providing services and support to those in need, we have created a positive change. Our efforts have helped 
          to improve the lives of many and we are committed to continuing to make a difference.</p>
      </div> </div>

      <div className='last-child grid grid-cols-4 divide-x w-5xl mx-auto'>
        <div className=' flex flex-col items-center justify-center gap-2'>
          <h3 className = 'text-5xl text-green-950 font-bold'>20M+</h3>
          <p>People served worldwide</p> 
        </div>
        <div className=' flex flex-col items-center justify-center gap-2 '>
           <h3 className = 'text-5xl text-green-950 font-bold'>142,790</h3>
          <p>Projects funded</p>
        </div>
        <div className=' flex flex-col items-center justify-center gap-2'>
           <h3 className = 'text-5xl text-green-950 font-bold'>1.8M</h3>
          <p>People to take action</p>
        </div>
        <div className=' flex flex-col items-center justify-center gap-2'>
           <h3 className = 'text-5xl text-green-950 font-bold'>5,246</h3>
          <p>Partner organizations</p>
        </div>
      </div>
        <div className='rounded-2xl bg-green-500 flex flex-col mt-10 w-[90%] mx-auto p-13'>
          <div className='flex justify-between'>
            <h3 className='text-white text-5xl font-semibold'>We can create a better tomorrow</h3>
            <button  className='
        bg-white
        text-black
        px-10
        py-3
        text-lg
        rounded-sm'>Donate</button>
          </div>
          <div>
            <p className='text-white text-2xl'>Every dollar counts and helps us bring hope and essential resources to those in need.</p>
          </div>
        </div>
    </div>
  )
}

export default Impact