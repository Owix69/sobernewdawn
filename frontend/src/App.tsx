import React from "react";
import "./App.css";
import { Toaster } from './components/ui/sonner';
import Header from './components/Header';
import Hero from './components/Hero';
import { About, Services, Team } from './components/Sections';
import Community from './components/Community';
import { Policies, FAQ } from './components/Policies';
import PaymentInsurance from './components/PaymentInsurance';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Team />
        <Community />
        <Policies />
        <PaymentInsurance />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
