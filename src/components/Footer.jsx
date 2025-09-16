import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import playStore from '../assets/Play Store.png';
import googlePlay from '../assets/Google Play.png';


import logo from '../assets/Jadoo.png';
function Footer() {
  return (
    <div className='mt-30 p-20'>
<div className='flex items-center justify-between mb-20'>
    <div>
        <img src={logo} alt='logo' className="mb-5" />
        <span className='text-gray-700 w-1/2'>Book your trip in minute, get full
Control for much longer.
</span>
    </div>

    <div>
        <h1 className='font-bold mb-5 text-md'>Company</h1>
        <ul className='text-gray-700'>
            <li>About</li>
            <li>Careers</li>
            <li>Mobile</li>
        </ul>

    </div>
    <div>
        <h1 className='font-bold mb-5 text-md'>Contact</h1>
        <ul className='text-gray-700'>
            <li>Help/FAQ</li>
            <li>Press</li>
            <li>Affilates</li>
        </ul>

    </div>

     <div>
        <h1 className='font-bold mb-5 text-md'>More</h1>
        <ul className='text-gray-700'>
            <li>Airlinefees</li>
            <li>Airline</li>
            <li>Low fare tips</li>
        </ul>

    </div>

    <div>
        <div className="flex gap-5 items-center mb-5">
           <FaFacebookF />
            <div className="bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 rounded-full p-2 flex items-center justify-center">
        <FaInstagram className="text-white text-xl" />
      </div>
           <FaTwitter />
        </div>
        <h1 className="text-gray-700 mb-5">Discover our app</h1>
        <div className="flex items-center gap-3 ">
       <img src={googlePlay} alt="Google Play" />
       <img src={playStore} alt="Play Store" />

        </div>


        </div>

  
</div>













{/* copyright */}
<div className="text-center text-gray-700 mb-5">All rights reserved@jadoo.com</div>

    </div>
  )
}

export default Footer
