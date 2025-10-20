import React from "react";
import Myprofile from "../assets/ImgB/Myprofile.png";
import { FaLinkedin, FaBehance, FaTwitter, FaDropbox } from "react-icons/fa";
import { SiClickup, SiPaychex } from "react-icons/si";
import { TbBrandElastic } from "react-icons/tb";
import { FaStripe } from "react-icons/fa6";

export default function MyPageB() {
  const buttonGradient = "linear-gradient(180deg,#34b027,#22a20b)";
  const partnerLogos = [
    { name: "ClickUp", Icon: SiClickup, showName: true },
    { name: "Dropbox", Icon: FaDropbox, showName: true },
    { name: "Paychex", Icon: SiPaychex, showName: true },
    { name: "elastic", Icon: TbBrandElastic, showName: true },
    { name: "stripe", Icon: FaStripe, showName: true },
  ];
  return (
    <div className="w-full min-h-screen bg-[#141414] text-white font-sans flex flex-col items-center">
      
      {/* ======================= 1. Navbar Section (Minimalist) ======================= */}
<div className="w-full min-h-screen bg-[#141414] text-white font-sans flex flex-col items-center">
      
      {/* ======================= 1. Navbar Section (Minimalist) ======================= */}
      <div className="w-full bg-black">
        <nav className="max-w-[1200px] w-full mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Menu Links: จัดซ้าย */}
            <div className="flex gap-8 text-xs text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Home</a>
              <a href="#" className="hover:text-white transition-colors">Case Studies</a>
              <a href="#" className="hover:text-white transition-colors">Testimonials</a>
              <a href="#" className="hover:text-white transition-colors">Recent work</a>
              <a href="#" className="hover:text-white transition-colors">Get In Touch</a>
            </div>
            {/* Menu Links: */}
            <div
              style={{ fontFamily: "IMB Plex Mono" }}
              className="flex gap-8 text-sm text-gray-400"
            >
              <a href="#" className="hover:text-white transition-colors">
                Home
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Case Studies
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Testimonials
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Recent work
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Get In Touch
              </a>
            </div>
            {/* Social Icons */}
            <div className="flex items-center gap-4 text-gray-400  ">
              <FaLinkedin className="hover:text-white transition-colors cursor-pointer" />
              <FaBehance className="hover:text-white transition-colors cursor-pointer" />
              <FaTwitter className="hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>
        </nav>
      </div>

      {/* ======================= 2. Hero Section ======================= */}
      <main className="flex-1 w-full flex items-center justify-center px-6 py-16">
        <div className="max-w-[1200px] w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: Text Block & Button */}
          <div className="order-2 md:order-1">
            <h2
              className="text-5xl md:text-6xl font-extrabold mb-6"
              style={{
                fontFamily: "Raleway, sans-serif",
                letterSpacing: "-0.5px",
              }}
            >
              Sombat Jaideemak
            </h2>
            <p className="text-base text-gray-400 mb-8 max-w-lg leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
              rem odit labore unde nemo omnis sequi hic sit laudantium
              repellendus recusandae vitae ea laborum, ipsa nisi eos autem.
            </p>
            {/* Button */}
            <button
              className="text-black font-semibold px-8 py-3 rounded-md transition-all hover:opacity-90 mt-2"
              style={{
                background: buttonGradient,
                boxShadow:
                  "0 10px 30px rgba(34,162,11,0.25), 0 0 40px rgba(34,162,11,0.18)",
              }}
            >
              Let's get started ▸
            </button>
          </div>

          {/* right photo */}
          <div className="flex justify-center md:justify-end order-1 md:order-2 relative">
            <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl shadow-green-900/40">
              <img
                src={Myprofile}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </main>

      {/* ======================= 3. Clients/Partners Section ======================= */}
      <footer className="w-full py-16 border-t border-[#242424]">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-base text-gray-400 mb-6 font-semibold">
            Worked with
          </p>
          {/* Logos */}
          <div className="flex flex-wrap items-center justify-between gap-8 md:gap-12">
            {partnerLogos.map(({ name, Icon }) => (
              <div
                key={name}
                className="flex items-center gap-3 opacity-30 hover:opacity-100 transition duration-300"
              >
                <Icon className="w-8 h-8 md:w-10 md:h-10 text-gray-300" />
                <span className="text-xl text-gray-300 hidden sm:inline">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}