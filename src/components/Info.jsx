import logo from '../img/profile-square.png'

export default function Info() {
   return (
      <>
         <img src={logo} className="profile-img" />
         <h1>Jamie Lloyd</h1>
         <span className="profession">Frontend Developer</span>
         <a href="www.jamielloyd.xyz" className="weblink"><p>jamielloyd.xyz</p></a>
         <section className="contact">
            <a><div className="contact-button email"><img />Email</div></a>
            <a><div className="contact-button linkedin"><img />LinkedIn</div></a>
         </section>
      </>
   )
}