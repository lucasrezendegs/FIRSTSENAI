/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutFRC from './components/AboutFRC';
import Infrastructure from './components/Infrastructure';
import Teams from './components/Teams';
import Sponsorship from './components/Sponsorship';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-zinc-50 selection:bg-white selection:text-black font-sans">
      <Navbar />
      <main>
        <Hero />
        <AboutFRC />
        <Infrastructure />
        <Teams />
        <Sponsorship />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
