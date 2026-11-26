import logo from '../img/profile-square.png'
import linkedinIcon from '../img/linkedin.svg'
import emailIcon from '../img/email.svg'

export default function Info() {
   return (
      <>
         <img src={logo} className="profile-img" alt="Profile photo" />
         <h1>Jamie Lloyd</h1>
         <span className="profession">Frontend Developer</span>
         <a href="https://jamielloyd.xyz/" className="weblink" target="_blank"><p>jamielloyd.xyz</p></a>
         <section className="contact">
            <a href='mailto:hello@jamielloyd.xyz' target="_blank"><div className="contact-button email"><img src={emailIcon} width="16px" />Email</div></a>
            <a><div className="contact-button linkedin"><img src={linkedinIcon} width="16px" alt="LinkedIn icon" />LinkedIn</div></a>
         </section>
      </>
   )
}