import Info from './components/Info.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

export default function App() {
   return (
      <>
         <div className="main-container">
            <Info />
            <About />
            <Footer />
         </div>
      </>
   )
}