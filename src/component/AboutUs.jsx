import React from 'react'

import { FaLongArrowAltRight } from "react-icons/fa"

const AboutUs = () => {
    const cards = [
        {
            num: "01",
            cause : "Prove every project",
            text :"Our Non-profit Organisation delivers transparent and accountable results for every project we undertake.",
            link : "See Proof"
        },
        {
            num: "02",
            cause : "Open book",
            text :"We firmly believe in transparency and strive to maintain an open book approach with all stakeholders.",
            link : "View Financials"
        },
        {
            num: "03",
            cause : "Local partnerships",
            text :"Building strong relationships with the community is vital and we work closely with local partners.",
            link : "Learn More"
        }
    ]
  return (

    <div className='grid
    grid-cols-3
    w-[90%]
    mx-auto
    divide-x
    rounded-2xl
    -mt-10
    relative
    z-12
    bg-white
    border
    border-[#808080]
    '> 
    {cards.map((C , index) => (
        <div className='p-10' key = {index}>
            <h1 className='
            text-4xl
            text-[#808080d3]
            font-bold
            '>{C.num}</h1>
            <h3 className='
            text-black
            text-2xl
            font-semibold
            '>{C.cause}</h3>
            <p>{C.text}</p>
            <a href="#" className='
            text-black
            text-2xl
            font-semibold
            '><FaLongArrowAltRight /> {C.link}</a>
        </div>
    ))}
        
        
       </div>
  )
}

export default AboutUs