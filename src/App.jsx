import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Subjects from './components/Subjects';
import About from './components/About';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import BookingEmbed from './components/BookingEmbed';
import Contact from './components/Contact';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Subjects />
        <About />
        <Pricing />
        <Faq />
        <BookingEmbed />
        <Contact />
        <InstagramFeed />
      </main>
      <Footer />
    </>
  );
}
