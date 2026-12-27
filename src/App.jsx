import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Moments from './components/Moments';
import HowItWorks from './components/HowItWorks';
import Reviews from './components/Reviews';
import Enquiry from './components/Enquiry';
import Footer from './components/Footer';
import ActionBar from './components/ActionBar';

export default function App() {
  // Which side the visitor is on. Chosen in the hero, it carries into the schedule and the form.
  const [kind, setKind] = useState('wedding');
  // Services ticked in the form. "Ask about this service" ticks one from the cards above.
  const [wanted, setWanted] = useState([]);
  const ask = (title) => setWanted((current) => (current.includes(title) ? current : [...current, title]));

  return (
    <>
      <a className="skip-link" href="#services">Skip to content</a>
      <Header />
      <main>
        <Hero onChoose={setKind} />
        <Services onAsk={ask} />
        <Moments />
        <HowItWorks kind={kind} onKind={setKind} />
        <Reviews />
        <Enquiry kind={kind} onKind={setKind} wanted={wanted} onWanted={setWanted} />
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
