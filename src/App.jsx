import Ad from "./components/Ad"
import Destinations from "./components/Destinations"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Subscription from "./components/Subscription"
import Testimonials from "./components/Testimonials"


function App() {
 return (
  <div className="w-[1300px] mx-auto">
 <Header />
 <Hero />
 <Services />
 <Destinations />
 <Ad />
 <Testimonials />
 <Subscription />
 <Footer />
  </div>
  )
}

export default App
