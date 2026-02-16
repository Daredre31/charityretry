import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";

const Card = () => {
    const cards = [
        {
            num: "01",
            cause : "cause",
            text :"We support education, healthcare, and poverty reduction.",
            link : "See Proof"
        },
        {
            num: "02",
            cause : "Get involved",
            text :"Volunteer or donate your skills to make a difference.",
            link : "View Financials"
        },
        {
            num: "03",
            cause : "Donation",
            text :"Contribute today and help us change lives and build a better future.",
            link : "Learn More"
        }
    ]
  return (

    <div className='grid
    lg:  grid-cols-3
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
            '>{C.link} <FaLongArrowAltRight /></a>
        </div>
    ))}
        
        
       </div>
  )
}

export default Card