import React from 'react'
import './Contact.css'
import mail_icon from '../../assets/mail_icon.png'
import call_icon from '../../assets/call_icon.png'
import location_icon from '../../assets/location_icon.png'
const Contact = () => {

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        formData.append("access_key", "cb78b507-34f3-4484-9839-8196d03fc612");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        }).then((res) => res.json());

        if (res.success) {
            alert("Your message has been sent successfully!");
        } else {
            alert("Something went wrong. Please try again.");
        }
    };





    return (
        <div id='contact' className='contact'>
            <div className='contact-title'>
                <h1>Get In Touch</h1>
            </div>
            <div className='contact-section'>
                <div className='contact-left'>
                    <h1>Let's talk</h1>
                    <p>I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime...</p>
                    <div className='contact-details'>
                        <div className='contact-detail'>
                            <img src={mail_icon} alt='' />
                            <p>shubhguptaa9044@gmail.com</p>
                        </div>
                        <div className='contact-detail'>
                            <img src={call_icon} alt='' />
                            <p>+91-6386787905</p>
                        </div>
                        <div className='contact-detail'>
                            <img src={location_icon} alt='' />
                            <p>Fatehpur , Uttarpradesh</p>
                        </div>
                    </div>
                </div>
                <form onSubmit={onSubmit} className="contact-right">
                    <label htmlFor="name">Your Name</label>
                    <input type="text" name="name" placeholder="Enter your name.." required />

                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" placeholder="Enter your email.." required />

                    <label htmlFor="message">Write your message here</label>
                    <textarea name="message" placeholder="Enter your message here.." rows="8" required></textarea>

                    <button type="submit" className="contact-submit">Submit now</button>
                </form>


            </div>

        </div>
    )
}

export default Contact
