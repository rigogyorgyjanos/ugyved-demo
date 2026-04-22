import Navbar from "./components/layout/Navbar";
import ThemeSwitcher from "./components/theme/ThemeSwitcher";

import Home from "./sections/Home";
import PracticeAreas from "./sections/PracticeAreas";
import About from "./sections/About";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <div className="min-h-screen bg-[color:var(--color-bg)] text-[color:var(--color-text)] transition-colors duration-300">
        <Navbar />
        <ThemeSwitcher />
        <main>
          <Home />
          <PracticeAreas />
          <About />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;