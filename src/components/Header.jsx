import logo from '../assets/Jadoo.png';
import { FaChevronDown } from 'react-icons/fa';



function Header() {
  return (
    <div className='py-10 px-10 flex justify-between items-center'>
      <div className="logo">
        <img src={logo} alt="logo"  className="w-17 h-auto"/>
      </div>
      <div>
        <ul className='flex gap-15 text-md items-center'>
            <li>Destinations</li>
            <li>Hotels</li>
            <li>Flights</li>
            <li>Booking</li>
            <li>Login</li>
            <li className='border-1 border-solid px-2 py-1 rounded-sm'>Sign Up</li>
            <li className='flex gap-1 items-center'>EN <FaChevronDown /> </li>
        </ul>
      </div>
    </div>
  )
}

export default Header
