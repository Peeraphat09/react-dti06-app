import React from "react";
import { Link } from "react-router-dom";
import Myprofile from "../assets/ImgB/Myprofile.png";
import { FaLinkedin, FaBehance, FaTwitter, FaDropbox } from "react-icons/fa";
import { SiClickup, SiPaychex } from "react-icons/si";
import { TbBrandElastic } from "react-icons/tb";
import { FaStripe } from "react-icons/fa6";

export default function MyPageB() {
  const buttonGradient = "linear-gradient(180deg,#34b027,#22a20b)";
  const partnerLogos = [
    { name: "ClickUp", Icon: SiClickup },
    { name: "Dropbox", Icon: FaDropbox },
    { name: "PAYCHEX", Icon: SiPaychex },
    { name: "elastic", Icon: TbBrandElastic },
    { name: "stripe", Icon: FaStripe },
  ];

  return (
    <div className="w-full min-h-screen bg-black text-white font-sans flex flex-col items-center">
      {/* ======================= 1. Navbar Section ======================= */}
      <div className="w-full flex justify-center pt-8 absolute z-10">
        <nav className="bg-[#141414] border border-[#2D2D2D] rounded-xl px-6 py-3 max-w-fit shadow-lg shadow-black/50">
          <div className="flex items-center justify-between gap-12">
            {/* Menu Links */}
            <div className="flex gap-6 text-sm text-gray-400">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link
                to="/casestudies"
                className="hover:text-white transition-colors"
              >
                Case Studies
              </Link>
              <Link
                to="/testimonials"
                className="hover:text-white transition-colors"
              >
                Testimonials
              </Link>
              <Link
                to="/recentwork"
                className="hover:text-white transition-colors"
              >
                Recent work
              </Link>
              <Link
                to="/contact"
                className="hover:text-white transition-colors"
              >
                Get In Touch
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 text-gray-400 text-lg">
              <FaLinkedin className="hover:text-white transition-colors cursor-pointer" />
              <FaBehance className="hover:text-white transition-colors cursor-pointer" />
              <FaTwitter className="hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>
        </nav>
      </div>

      {/* ======================= 2. Hero Section ======================= */}
      <main className="flex-1 w-full flex items-center justify-center px-6 pt-32 pb-16">
        <div className="max-w-[1200px] w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: Text Block & Button */}
          <div className="order-2 md:order-1">
            <h2
              className="text-5xl md:text-6xl font-extrabold mb-4"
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
              className="text-white font-semibold px-8 py-3 rounded-md transition-all hover:opacity-90 mt-2"
              style={{
                fontFamily: "IBM Plex Mono ",
                background: buttonGradient,
                boxShadow:
                  "0 10px 30px rgba(34,162,11,0.25), 0 0 40px rgba(34,162,11,0.18)",
              }}
            >
              Let's get started ▸
            </button>
          </div>

          {/* Right: Circular Photo */}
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
      <footer className="w-full py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-sm text-gray-400 mb-6 font-semibold">
            Worked with
          </p>

          {/* Logos Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {partnerLogos.map(({ name, Icon }) => (
              <div
                key={name}
                className="flex items-center justify-center gap-3 border border-[#2D2D2D] rounded-lg p-4 h-20 text-gray-400 transition duration-300 hover:border-white/50 cursor-pointer"
              >
                <Icon className="w-5 h-5 text-gray-400 opacity-60" />
                <span className="text-sm font-medium opacity-60">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
