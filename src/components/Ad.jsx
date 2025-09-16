import { FaMapMarkedAlt, FaCreditCard, FaPlaneDeparture } from "react-icons/fa";
import banner from '../assets/banner.png'

function Ad() {
  return (
    <div className="flex items-center mx-auto px-15">
     
<div className="w-1/2">
      <h6 className="text-gray-700 text-center mt-10">Easy and Fast</h6>
      <h1 className="text-center text-5xl font-bold font-serif mb-20 text-justify">Book your next trip  <br/>
In 3 easy steps</h1>
<div className="flex items-center gap-5 justify-left mb-5 ml-0">
<FaMapMarkedAlt size={50}  className="text-yellow-500"/>
<div>
    <h6 className="font-bold">Choose Destination</h6>
    <p>Explore top places around the world with ease.</p>
</div>
</div>


<div className="flex items-center  gap-5 justify-left mb-5">
<FaCreditCard  size={50}  className="text-red-500"/>
<div>
    <h6>Make Payment</h6>
    <p>Secure and flexible payment options for your trip.</p>
</div>
</div>


<div className="flex items-center  gap-5 justify-left">
<FaPlaneDeparture  size={50}  className="text-blue-500"/>
<div>
    <h6>Reach Airport on Selected Date</h6>
    <p>Smooth travel experience from takeoff to arrival.</p>
</div>
</div>

</div>


<div>
    <img src={banner} alt="banner" />
</div>



    
    </div>
  )
}

export default Ad
