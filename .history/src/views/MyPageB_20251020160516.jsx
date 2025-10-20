import React from "react";
import Myprofile from "../assets/ImgB/Myprofile.png";
import { FaLinkedin, FaBehance, FaTwitter, FaDropbox } from "react-icons/fa";
import { SiClickup, SiPaychex } from "react-icons/si";
import { TbBrandElastic } from "react-icons/tb";
import { FaStripe } from "react-icons/fa6";

export default function MyPageB() {
  const buttonGradient = "linear-gradient(180deg,#34b027,#22a20b)";

  // โลโก้สำหรับส่วน 'Worked with' (มีการกำหนดชื่อและไอคอน)
  const partnerLogos = [
    { name: "ClickUp", Icon: SiClickup },
    { name: "Dropbox", Icon: FaDropbox },
    { name: "PAYCHEX", Icon: SiPaychex }, // PAYCHEX เป็นตัวพิมพ์ใหญ่ตามภาพ
    { name: "elastic", Icon: TbBrandElastic },
    { name: "stripe", Icon: FaStripe },
  ];

  return (
    <div className="w-full min-h-screen bg-[#141414] text-white font-sans flex flex-col items-center">
      {/* ======================= 1. Navbar Section (พร้อมขอบเทา) ======================= */}
      <div className="w-full bg-black">
        {/* เพิ่ม border-b border-[#2D2D2D] เพื่อสร้างขอบเทาด้านล่าง */}
        <nav className="max-w-[1200px] w-full mx-auto px-6 py-4 border-b border-[#2D2D2D]">
          <div className="flex items-center justify-between">
            {/* Menu Links: ใช้ text-sm ตามภาพ */}
            <div className="flex gap-8 text-sm text-gray-400">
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

            {/* Social Icons: ใช้ text-base หรือ text-lg ให้มีขนาดที่เหมาะสม */}
            <div className="flex items-center gap-4 text-gray-400 text-lg">
              <FaLinkedin className="hover:text-white transition-colors cursor-pointer" />
              <FaBehance className="hover:text-white transition-colors cursor-pointer" />
              <FaTwitter className="hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>
        </nav>
      </div>

      {/* ======================= 2. Hero Section (รักษา Layout 2 Col เดิม) ======================= */}
      <main className="flex-1 w-full flex items-center justify-center px-6 py-16">
        <div className="max-w-[1200px] w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: Text Block & Button */}
          <div className="order-2 md:order-1">
            <h2
              className="text-5xl md:text-6xl font-extrabold mb-4" // ปรับ mb-4 ให้ใกล้เคียง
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

      {/* ======================= 3. Clients/Partners Section (Logos ในกล่องมีขอบ) ======================= */}
      <footer className="w-full py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-sm text-gray-400 mb-6 font-semibold">
            Worked with
          </p>

          {/* Logos Grid: ใช้ Grid เพื่อให้กล่องโลโก้มีขนาดเท่าๆ กัน */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {partnerLogos.map(({ name, Icon }) => (
              // กล่องโลโก้: มีขอบบางๆ และพื้นหลังโปร่งใสตามภาพ
              <div
                key={name}
                className="flex items-center justify-center gap-3 border border-[#2D2D2D] rounded-lg p-4 h-20 
                           text-gray-400 transition duration-300 hover:border-white/50 cursor-pointer"
              >
                {/* Icon: ขนาด w-5 h-5 และมีความทึบแสงต่ำ */}
                <Icon className="w-5 h-5 text-gray-400 opacity-60" />

                {/* Name: ขนาด text-sm และมีความทึบแสงต่ำ */}
                <span className="text-sm font-medium opacity-60">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
