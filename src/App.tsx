import { useState } from "react";

import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";

import Preloader from "./components/preloader/Preloader";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

import Hero from "./sections/hero/Hero";
import Machine from "./sections/machine/Machine";
import Technology from "./sections/technology/Technology";
import Drinks from "./sections/drinks/Drinks";
import RobotExperience from "./sections/robot/RobotExperience";
import About from "./sections/about/About";
import Contact from "./sections/contact/Contact";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ThemeProvider>
      <LanguageProvider>
        {isLoading && (
          <Preloader onComplete={() => setIsLoading(false)} />
        )}

        <div className="min-h-screen">
          <Navbar />

          <main>
            <Hero />
            <Machine />
            <Technology />
            <Drinks />
            <RobotExperience />
            <About />
            <Contact />
          </main>

          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;