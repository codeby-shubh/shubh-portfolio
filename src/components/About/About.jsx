import React from 'react'
import './About.css'
import profile_img from '../../assets/profile_img.png'
const About = () => {

  

  return (
    <div id='about' className='about'>
      <div className='about-title'>
        <h1>About Me</h1>
      </div>
      <div className='about-sections'>
        <div className='about-left'>
          <img src={profile_img} alt='' />
        </div>
        <div className='about-right'>
          <div className='about-para'>
            <p>I am a B.Tech student specializing in Computer Science and
              Engineering with a strong foundation in programming languages, web development and
              machine learning. My educational background includes significant
              accomplishments in coding and practical experience
              through projects. I am passionate about developing solutions
              using technology and possess a keen interest in Web development and
              Machine learning.</p>

          </div>
          <div className='about-skills'>
            <div className='about-skill'><p>HTML & CSS</p> <hr style={{ width: "80%" }}></hr></div>
            <div className='about-skill'>  <p>React JS</p> <hr style={{ width: "70%" }}></hr></div>
            <div className='about-skill'> <p>JavaScript</p> <hr style={{ width: "60%" }}></hr></div>
            <div className='about-skill'><p><p>Next JS</p> <hr style={{ width: "50%" }}></hr></p> </div>
            <div className='about-skill'><p><p>Backend development</p> <hr style={{ width: "40%" }}></hr></p> </div>
            <div className='about-skill'><p><p>Graphic desiging</p> <hr style={{ width: "80%" }}></hr></p> </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default About
