import React, { useState } from 'react'
import logo from '../../assets/logo.png'
import { Link } from 'react-router-dom'
import { Menu } from 'lucide-react';
import Signupcomponent from './Signupcomponent';

const Header = () => {
  const [toggle, setToggle] = useState(false);
  return (
 <header className="bg-[rgb(245,247,250)] flex items-center justify-between max-lg:px-3 xl:px-32 max-xl:px-12 py-6">
  <div className="max-lg:pl-3">
    <img src={logo} alt="logo" />
  </div>

  
  <div className={`w-[70%] max-xl:w-[73%] max-lg:bg-white flex lg:justify-between lg:items-center max-lg:flex-col text-[rgb(24,25,31)] font-normal max-lg:fixed max-lg:top-18 max-lg:h-96 max-lg:w-full max-lg:px-4 ${toggle ? "max-lg:block" : "max-lg:hidden"}`}>
    <nav>
      <ul className= "flex gap-x-8 max-lg:gap-y-4 max-lg:flex-col" >
        <li><Link to="">Home</Link></li>
        <li><Link to=".pages/Servie.jsx">Service</Link></li>
        <li><Link to="">Features</Link></li>
        <li><Link to="">Products</Link></li>
        <li><Link to="">Testimonials</Link></li>
        <li><Link to="">FAQs</Link></li>
      </ul>
    </nav>

    <nav>
      <ul className="flex gap-x-8 max-lg:gap-y-4 max-lg:flex-col lg:items-center max-lg:mt-4">
        <li className="text-green-600"><Link to="">Login</Link></li>
        <li> <Signupcomponent   text="Signup"/>
        </li>
      </ul>
    </nav>
  </div>

  
  <button className="lg:hidden hover:cursor-pointer" onClick={() => {
    setToggle(!toggle)
  }}>
    <Menu />
  </button>
</header>

  )
}

export default Header;