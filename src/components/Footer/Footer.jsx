import React from 'react'
import './Footer.css'
import logo2 from '../../assets/logo2.png'
import logo from '../../assets/logo.png'
import user_icon from '../../assets/user_icon.png'

const Footer = () => {
    return (
        <div id='footer' className='footer'>
            <div className='footer-top'>
                <div className='footer-top-left'>
                    <img width={100} src={logo2} alt='' />
                    {/* <img width={100} src={logo} alt='' /> */}
                    <p>"Thank you for visiting my portfolio. I appreciate your time!"😊</p>

                </div>
                <div className='footer-top-right'>
                    <div className='footer-emiail-input'>
                        <img width={40} src={user_icon} alt='' />
                        <input type='email' placeholder='Your Email Address' />
                    </div>
                    <div className='footer-subscribe'>
                        <button>Subscribe</button>
                    </div>
                </div>
                <hr/>
                <div className='fooer-bottom'>
                    <p className='footer-bottom-left'>© 2025 Shubh Gupta. All rights reserved.</p>
                    <div className='footer-bottom-right'>
                        <a href='#'>Privacy Policy</a>
                        <a href='#'>Terms & Conditions</a>
                        <a href='#'>connect with me</a>
    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
