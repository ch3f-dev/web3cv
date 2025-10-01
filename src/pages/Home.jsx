import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';

const Home = () => {

  useEffect(() => {
    const slider = document.querySelector("#slider");
    const dots = document.querySelectorAll("#dots span");

    function updateDots() {
      const index = Math.round(slider.scrollTop / window.innerHeight);
      dots.forEach((dot, i) => {
        dot.classList.toggle("opacity-100", i === index);
        dot.classList.toggle("opacity-50", i !== index);
        dot.classList.toggle("scale-125", i === index);
      });
    }

    slider.addEventListener("scroll", () => {
      requestAnimationFrame(updateDots);
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        slider.scrollTo({ top: i * window.innerHeight, behavior: "smooth" });
      });
    });

    updateDots();
  }, []);

  return (
    <div className="bg-gray-900 text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Turn Your CV Into Web3 Identity</h1>
        <p className="text-lg md:text-xl mb-6">Upload your CV, revamp it to Web3, and mint your free SBT.</p>
        <a href="/dashboard">
          <button className="bg-blue-500 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600">
            Go to Dashboard
          </button>
        </a>
      </section>

      {/* Steps Slider */}
      <div className="relative h-screen w-screen overflow-hidden bg-gray-900">
        <div id="slider" className="h-full w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth">
          <div className="h-screen flex items-center justify-center bg-red-500 snap-start text-white text-3xl font-bold">1. Upload CV</div>
          <div className="h-screen flex items-center justify-center bg-blue-500 snap-start text-white text-3xl font-bold">2. Revamp to Web3 CV</div>
          <div className="h-screen flex items-center justify-center bg-green-500 snap-start text-white text-3xl font-bold">3. Mint Free SBT</div>
        </div>
        <div id="dots" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 cursor-pointer">
          <span className="w-3 h-3 rounded-full bg-white opacity-50"></span>
          <span className="w-3 h-3 rounded-full bg-white opacity-50"></span>
          <span className="w-3 h-3 rounded-full bg-white opacity-50"></span>
        </div>
      </div>
    </div>
  );
};

export default Home;
