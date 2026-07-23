import Header from './components/Header';
import Hero from './components/Hero';
import ServiceTicker from './components/ServiceTicker';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Process from './components/Process';
import Reputation from './components/Reputation';
import EventEnquiry from './components/EventEnquiry';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <ServiceTicker />
        <About />
        <Services />
        <Gallery />
        <Process />
        <Reputation />
        <EventEnquiry />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}

export default App;
