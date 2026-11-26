import github from '../img/github.svg'
import bluesky from '../img/bluesky.svg'
import instagram from '../img/instagram.svg'
import xTwitter from '../img/xTwitter.svg'

export default function Footer() {
   return (
      <>
         <section className="footer">
            <a href="https://jamielloyd.xyz/" target="_blank"><img src={github} alt="GitHub icon" /></a>
            <a href="https://jamielloyd.xyz/" target="_blank"><img src={bluesky} alt="Bluesky icon" /></a>
            <a href="https://jamielloyd.xyz/" target="_blank"><img src={instagram} alt="Instagram icon" /></a>
            <a href="https://jamielloyd.xyz/" target="_blank"><img src={xTwitter} alt="X icon" /></a>
         </section>
      </>
   )
}