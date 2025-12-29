import React from 'react'
import { useState } from 'react';
import {GiHamburgerMenu} from "react-icons/gi"
const Navabar = ({filteredNews}) => {
  const [show, setShow] = useState(false);
  return (
    <nav>
      <div className='logo'>
        <img src="/logo-without-bg.png" alt='logo' />
      </div>
       <ul className={show ? "show" : ""}>
        <li onClick={() => filteredNews("everything")}>ALL</li>
        <li onClick={() => filteredNews("business")}>BUSINESS</li>
        <li onClick={() => filteredNews("entertainment")}>ENTERTAINMENT</li>
        <li onClick={() => filteredNews("general")}>GENERAL</li>
        <li onClick={() => filteredNews("health")}>HEALTH</li>
        <li onClick={() => filteredNews("science")}>SCIENCE</li>
        <li onClick={() => filteredNews("sports")}>SPORTS</li>
        <li onClick={() => filteredNews("technology")}>TECHNOLOGY</li>
       </ul>
       <GiHamburgerMenu onClick={() => setShow(!show)} />
    </nav>
  )
}

export default Navabar
