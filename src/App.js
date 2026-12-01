import Navbar from "./Components/Nav";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Shop from "./Pages/Shop";
import {Routes,Route,BrowserRouter} from "react-router-dom";
import "./index.css";
import "./App.css";
function App(){return <BrowserRouter><div className="app-shell"><Navbar/><main className="app-main"><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/></Routes></main><Footer/></div></BrowserRouter>}
export default App;
