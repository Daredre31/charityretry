import React from 'react'
import Card from './Card'

export const About = () => {

  const card = [
    
  ]
  return (
    <div className='grid grid-cols-[600px_1fr_1fr] mt-6
    p-7'>
        
        <div className='flex flex-col gap-9
        p-10'>
            <h4>About Us</h4>
            <h1 className='
            text-green-950
            text-[65px]
            font-semibold
            leading-[90%]'>Our journey of compassion and hope</h1>
            <p className='
              text-xl
              text-green-950
            '>Join us on a journey towards compassion and hope. Through our non-profit organisation,
                 we strive to make a positive impact on the world. Give back to your 
                community and be a part of something greater than yourself.</p>
                <p className='
              text-xl
              text-green-950
            '>A transformational journey towards bringing hope and compassion to the world.</p>
               <div>
                <button className='
                ml-0
                border
                border-black
                px-8
                py-3
                rounded-xl
                font-semibold
                '>Read More</button> </div>
        </div>
        <div>
            <div className='flex flex-col space-y-2'>
                <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-0001.jpg" alt="" className='
                w-[90%]
                h-80
                rounded-xl'/>
                <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-03.jpg" alt="" 
                className='w-[90%] h-60
                rounded-xl'/>
            </div>
        </div>
        <div className='flex flex-col space-y-2
        mt-20'>
            <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-02.jpg" alt="" 
            className='w-[90%] h-60 rounded-xl'/>
            <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-0004.jpg" alt=""
            className='w-[90%] h-80 rounded-xl' />
        </div>
    </div>
  )
}
