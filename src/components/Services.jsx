import weather from '../assets/Group 48.png';
import flight from '../assets/plane.png';
import event from '../assets/Group 50.png';
import customization from '../assets/Group 49.png';


function Services() {
  return (
    <div className="mt-5  h-[500px] p-15">
      <h6 className="text-gray-700 text-center mt-10">CATEGORY</h6>
      <h1 className="text-center text-3xl font-bold font-serif mb-20">We Offer Best Services</h1>


      <div className='flex items-center gap-2 mt-7 justify-around '>
<div className='shadow-md rounded-md  w-[220px] h-[270px]'> 
     <img src={weather} alt='Calculated Weather'   className='mx-auto w-20 h-20' />
    <h1 className='font-bold p-3 text-center'>Calculated Weather </h1>
    <p className='w-1/2 text-center mx-auto text-sm'>Built Wicket longer admire do barton vanity itself do in it.</p>
  
</div>

<div className='shadow-md rounded-md  w-[220px] h-[270px]'>
     <img src={flight} alt='Best Flights'   className='mx-auto w-20 h-20' />
    <h1 className='font-bold p-3  text-center'>Best Flights</h1>
    <p className='w-1/2 text-center mx-auto text-sm'>Engrossed listening. Park gate sell they west hard for the.</p>
   
</div>



<div className='shadow-md rounded-md  w-[220px] h-[270px]'>
     <img src={event} alt='Local Events'  className='mx-auto w-20 h-20'  />
    <h1 className='font-bold p-3 text-center'>Local Events</h1>
    <p className='w-1/2 text-center mx-auto text-sm'>Barton vanity itself do in it. Preferd to men it engrossed listening. </p>
   
</div>

<div className='shadow-md rounded-md  w-[220px] h-[270px]'> 
      <img src={customization} alt='Customization'    className='mx-auto w-20 h-20' />
    <h1 className='font-bold p-3 text-center'>Customization</h1>
    <p className='w-1/2 text-center mx-auto text-sm'>We deliver outsourced
aviation services for
military customers</p>
 
</div>



      </div>
    </div>
  )
}

export default Services
