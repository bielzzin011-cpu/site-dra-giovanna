import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Specialties from './components/Specialties';
import Environment from './components/Environment';
import ClinicDecorations from './components/ClinicDecorations';
import Malocclusions from './components/Malocclusions';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MascotWidget from './components/MascotWidget';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Specialties />
        <Environment />
        <ClinicDecorations />
        <Malocclusions />
        <Contact />
      </main>
      <Footer />
      <MascotWidget />
    </div>
  );
}

export default App;
