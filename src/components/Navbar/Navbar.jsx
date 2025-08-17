import React, { useRef, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
// import logo2 from '../../assets/logo2.png'
import logo0 from '../../assets/logo0.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import menu_open from '../../assets/menu_open.png'
import menu_close from '../../assets/menu_close.png'
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="navbar">
      <img width={60} src={logo0} alt="Logo" />
      <img width={80} src={logo} alt="Logo" />
      <img
        width={40}
        src={menu_open}
        alt="Open Menu"
        className={`nav-mob-open ${isMenuOpen ? 'hidden' : ''}`}
        onClick={toggleMenu}
      />
      <ul className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
        <img
          width={40}
          src={menu_close}
          alt="Close Menu"
          className="nav-mob-close"
          onClick={toggleMenu}
        />
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#home">
            <p onClick={toggleMenu}>Home</p>
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#about">
            <p onClick={toggleMenu}>About Me</p>
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#services">
            <p onClick={toggleMenu}>Services</p>
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#work">
            <p onClick={toggleMenu}>Portfolio</p>
          </AnchorLink>
        </li>
        <li>
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            <p onClick={toggleMenu}>Contact</p>
          </AnchorLink>
        </li>
      </ul>
      <div className="nav-connect">
        <AnchorLink className="anchor-link" offset={50} href="#contact">
          Connect With Me
        </AnchorLink>
      </div>
    </div>
  );
};

export default Navbar;
