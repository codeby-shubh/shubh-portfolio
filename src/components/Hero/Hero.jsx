import React from 'react'
import './Hero.css'
import profile_img2 from '../../assets/profile_img2.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'
// import saumya from '../../assets/saumya.pdf';
import shubh from '../../assets/shubh.pdf';
import linkedin from '../../assets/linkedin.png'
import github from '../../assets/github.png'
const Hero = () => {
    return (
        <div id="home" className="hero">
            <img src={profile_img2} alt="" height="300vw" />
            <h1>
                Hi, I'm <span>Shubh Gupta</span>!
            </h1>
            <p>
                Welcome to my portfolio! I specialize in Web Development.
                Passionate about creating user-centric, visually appealing digital experiences.
            </p>



            <div className="conn-pages">
                <a href="https://github.com/shubh2724" target="_blank" rel="noopener noreferrer">
                    <img width={30} src={github} alt="GitHub" />
                </a>
                <a href="https://www.linkedin.com/in/shubh-gupta-b63b0a27b/" target="_blank" rel="noopener noreferrer">
                    <img width={30} src={linkedin} alt="LinkedIn" />
                </a>
            </div>


            <div className="hero-action">
                <div className="hero-connect">
                    <AnchorLink className="anchor-link" offset={50} href="#contact">
                        Connect With Me
                    </AnchorLink>
                </div>
                <a href={shubh} download="Shubh's_Resume">
                    <button className="hero-resume">My Resume</button>
                </a>
            </div>
        </div>
    );
};

export default Hero;