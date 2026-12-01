import logo from './logo.svg';
import Navbar from './Components/Nav';
import './index.css';
import './App.css';
import Footer from './Components/Footer';

//pages
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Shop from './Pages/Shop';
import { Routes, Route } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>

      <div style={styles}>

        {/* NAVBAR ALWAYS SHOWS */}
        <Navbar />

        {/* PAGE CONTENT */}
        <Routes>

          <Route path="/" element={<Home /> } />

          <Route path="/shop" element={<Shop />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

        </Routes>

       

        {/* FOOTER ALWAYS SHOWS */}
        <Footer />

      </div>

    </BrowserRouter>
  );
}
const styles = {
  app: {
    minHeight: "100vh",
  },
};

export default App;
