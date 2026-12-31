import "../home.css";
import Navbar from "../Component/Navbar";
import Hero from "../Component/Hero";
import Categories from "../Component/Categories";
import Unisex from "../Component/unisex";
import DesignYourOwn from "../Component/Design";
import About from "../Component/About";
import Footer from "../Component/Footer";

function Landingpage() {
  return (
    <div className="home">
      <Navbar />
      <Hero />
      {/* Wrapped together so the department bar stops sticking after the shelves. */}
      <div>
        <Categories />
        <Unisex />
      </div>
      <DesignYourOwn />
      <About />
      <Footer />
    </div>
  );
}

export default Landingpage;
