// App.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Trading from './components/Trading';
import Software from './components/Software';
import About from './components/About';
import Footer from './components/Footer';
import FloatingSocial from './components/FloatingSocial'; // Add this line

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Services />
      <Trading />
      <Software />
      <About />
      <Footer />
       <FloatingSocial /> {/* Add this line */}
    </div>
  );
}

export default App;