import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import './index.css';


// Pages
// import Home from './pages/Home';
// import Services from './pages/Services';
// import Portfolio from './pages/Portfolio';
// import About from './pages/About';
// import Contact from './pages/Contact';
// import BookNow from './pages/BookNow';
// import NotFound from './pages/NotFound';

// // Service Pages
// import EventPlanning from './pages/services/EventPlanning';
// import Catering from './pages/services/Catering';
// import Decoration from './pages/services/Decoration';
// import Entertainment from './pages/services/Entertainment';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* <Route path="/services" element={<Services />} />
            <Route path="/services/planning" element={<EventPlanning />} />
            <Route path="/services/catering" element={<Catering />} />
            <Route path="/services/decoration" element={<Decoration />} />
            <Route path="/services/entertainment" element={<Entertainment />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book" element={<BookNow />} />
            <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </div>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;