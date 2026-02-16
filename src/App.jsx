import React from 'react'
import Navbar from './component/Nav'
import Hero from './component/Hero'
import Card from './component/Card'
import { About } from './component/About'
import AboutUs from './component/AboutUs'
import Impact from './component/Impact'
import Involved from './component/Involved'


const App = () => {
  return (

    <div>

       <Hero />
       <Card />
       <About />
       {/* <AboutUs /> */}
       <Impact />
       <Involved />
       </div>
  )
}

export default App
