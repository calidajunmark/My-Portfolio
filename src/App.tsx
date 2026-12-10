import { BrowserRouter, Routes, Route } from "react-router-dom";
import Contact from "./pages/Contact";
import Project from "./pages/Project";
import About from "./pages/About";
import Home from "./pages/Home";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import GuestBook from "./pages/GuestBook";

function App (){

    return (
        <BrowserRouter>
            <Navbar />
            <Routes>

                <Route path="/" element = {<Home />} />
                <Route path="/about" element = {<About />} />
                <Route path="/Project" element = {<Project />} />
                <Route path="/contact" element = {<Contact />} />
                <Route path="/guestbook" element = {<GuestBook />} />
            </Routes>
            <Footer />

        </BrowserRouter>
    );
}

export default App;