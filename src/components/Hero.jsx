import React from 'react'
import { FaPlay } from "react-icons/fa";
import traveller from '../assets/Traveller 1.png'

function Hero() {
  return (
    <div className='flex  items-center justify-around'>
    <div className='w-1/2'>
        <span className='text-orange-500 text-2xl font-bold py-5'>Best Destinations around the world</span>
        <h1 className='text-7xl font-bold py-5 font-serif'>Travel, <span className='underline decoration-orange-500'>enjoy</span>
 <br/> and live a new
and full life</h1>
<p className='text-justified w-120'>
    Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the
</p>


<div className='flex gap-10 mt-10'>
    <button className="bg-yellow-500  text-white font-bold py-2 px-4 rounded">Find out more</button>
 <button className='flex items-center gap-2'>
<div className="bg-orange-500 rounded-full p-3 inline-flex items-center justify-center">
  <FaPlay className="text-white" />
</div> Play Demo</button>
</div>
    </div>
    <div>
<img src={traveller} alt='hero banner' className='w-150 h-auto' />
    </div>
    </div>
  )
}

export default Hero
