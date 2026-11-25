import github from '../img/github.svg'
import bluesky from '../img/bluesky.svg'
import instagram from '../img/instagram.svg'
import xTwitter from '../img/xTwitter.svg'

export default function Footer() {
   return (
      <>
         <section className="footer">
            <a href="https://jamielloyd.xyz/" target="_blank"><img src={github} /></a>
            <a href="https://jamielloyd.xyz/" target="_blank"><img src={bluesky} /></a>
            <a href="https://jamielloyd.xyz/" target="_blank"><img src={instagram} /></a>
            <a href="https://jamielloyd.xyz/" target="_blank"><img src={xTwitter} /></a>
         </section>
      </>
   )
}