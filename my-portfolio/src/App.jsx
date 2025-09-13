import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow pt-16">
        <section id="home" className="w-screen h-screen relative flex items-center justify-center overflow-hidden">
          <Home />
        </section>

        <section id="about" className="w-screen h-screen flex items-center justify-center">
          <About />
        </section>

        <section id="projects" className="w-screen h-screen flex items-center justify-center">
          <Projects />
        </section>

        <section id="contact" className="w-screen h-screen flex items-center justify-center">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;