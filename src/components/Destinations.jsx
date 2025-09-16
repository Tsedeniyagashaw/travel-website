import Europe from '../assets/Europe.png';
import London from '../assets/London.jpg';
import Rome from '../assets/Rome.png';
import {  FaPlane } from "react-icons/fa";



function Destinations() {
  return (
     <div className="mt-5  p-15">
      <h6 className="text-gray-700 text-center  mt-10">Top Selling</h6>
      <h1 className="text-center text-3xl font-bold font-serif mb-20">Top Destinations</h1>
    <div className='flex items-center justify-around w-[1100px] mx-auto'>
      <div className='shadow-lg rounded-md'>
        <img src={Rome} alt='Rome, Italty' className='w-75 h-auto mb-5' />
       <div className='flex justify-between items-center mb-3 px-2'>
        <span>Rome, Italty</span>
        <span>$5,42k</span></div>
        <span className='flex items-center gap-2 mb-10 px-2'>
         <FaPlane  style={{ transform: "rotate(-45deg)" }}/> 10 Days Trip

        </span>
 </div>

    <div className='shadow-lg rounded-md'>
        <img src={London} alt='London, UK' className='w-75 h-auto mb-5' />
       <div className='flex justify-between items-center mb-3 px-2'>
        <span>London, UK</span>
        <span>$4.2k</span></div> 
        <span className='flex items-center gap-2  mb-10 px-2'>
         <FaPlane  style={{ transform: "rotate(-45deg)" }}/> 12 Days Trip

        </span>
 </div>

    <div className='shadow-lg rounded-md'>
        <img src={Europe} alt='Full Europe' className='w-75 h-auto mb-5' />
       <div className='flex justify-between items-center mb-3 px-2'>
        <span>Full Europe</span>
        <span>$15k</span></div>
        <span className='flex items-center gap-2  mb-10 px-2'>
         <FaPlane  style={{ transform: "rotate(-45deg)" }}/>28 Days Trip

        </span>
 </div>

</div>

    </div>
  )
}

export default Destinations
