import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import './App.css';
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import HomeAppliances from "./pages/HomeAppliances";
import HomeApplianceDetails from "./pages/HomeApplianceDetails";
import BuyCart from "./pages/BuyCart";
import Eletronics from "./pages/Eletronics";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Contact"element={<Contact/>}/>
        <Route path="/Login" element={<Login/>} />
        <Route path="/SignUp" element={<SignUp/>} />
        <Route path="/HomeAppliances" element={<HomeAppliances/>} />
        <Route path="/HomeApplianceDetails" element={<HomeApplianceDetails/>} />
        <Route path="/BuyCart" element={<BuyCart/>} />
        <Route path="/Eletronics" element={<Eletronics/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
