import React from "react";
// ตรวจสอบให้แน่ใจว่า path ไปยังรูปภาพถูกต้อง
import Myprofile from "../assets/imgB/PhotoB.png";
import { FaLinkedin, FaBehance, FaTwitter, FaDropbox } from "react-icons/fa";
import { SiClickup, SiPaychex } from "react-icons/si";
import { TbBrandElastic } from "react-icons/tb";
import { FaStripe } from "react-icons/fa6";

export default function MyPageB() {
  // กำหนดสีเขียวสำหรับปุ่ม (อ้างอิงจากโค้ดเดิม)
  const buttonGradient = "linear-gradient(180deg,#34b027,#22a20b)";

  // โลโก้ที่ใช้ในส่วน "Worked with"
  const partnerLogos = [
    { name: "ClickUp", Icon: SiClickup, showName: true }, // เพิ่ม showName เป็น true
    { name: "Dropbox", Icon: FaDropbox, showName: true },
    { name: "Paychex", Icon: SiPaychex, showName: true },
    { name: "elastic", Icon: TbBrandElastic, showName: true },
    { name: "stripe", Icon: FaStripe, showName: true },
  ];

  return (
    <div className="w-full min-h-screen bg-[#141414] text-white font-sans flex flex-col items-center">
      {/* ======================= 1. Navbar Section (Minimalist) ======================= */}
      <div className="w-full bg-black">
        <nav className="max-w-[1200px] w-full mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Menu Links: จัดซ้าย */}
            <div className="flex gap-8 text-xs text-gray-400">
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

            {/* Social Icons: จัดขวาและปรับขนาดเล็กมากตามภาพใหม่ */}
            <div className="flex items-center gap-3 text-gray-400 text-sm">
              <FaLinkedin className="hover:text-white transition-colors cursor-pointer" />
              <FaBehance className="hover:text-white transition-colors cursor-pointer" />
              <FaTwitter className="hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>
        </nav>
      </div>

      {/* ======================= 2. Hero Section (Centralized) ======================= */}
      {/* จัด Main Content ให้อยู่กึ่งกลางหน้าจอ และใช้พื้นที่ส่วนใหญ่ */}
      <main className="flex-1 w-full flex items-center justify-center px-6 py-16">
        <div className="max-w-[800px] w-full flex flex-col items-center text-center">
          {/* Circular Photo: ย้ายมาอยู่เหนือข้อความ และจัดกึ่งกลาง */}
          <div className="w-64 h-64 rounded-full overflow-hidden shadow-2xl shadow-green-900/40 mb-10">
            <img
              src={Myprofile}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text Block & Button: จัดกึ่งกลาง */}
          <div className="flex flex-col items-center">
            <h2
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{
                fontFamily: "Monomaniac One, sans-serif",
                letterSpacing: "-0.5px",
              }}
            >
              Sombat Jaideemak
            </h2>
            <p className="text-sm text-gray-400 mb-8 max-w-md leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt
              rem odit labore unde nemo omnis sequi hic sit laudantium
              repellendus recusandae vitae ea laborum, ipsa nisi eos autem.
            </p>

            {/* Button: ใช้ In-line style เดิมเพื่อคง Gradient และ Shadow */}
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
        </div>
      </main>

      {/* ======================= 3. Clients/Partners Section (Footer) ======================= */}
      {/* ปรับให้เป็นส่วนแยกที่อยู่ด้านล่างสุด ไม่ใช่ Hero Section */}
      <footer className="w-full py-16 bg-black">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-xs text-gray-400 mb-6 font-semibold">
            Worked with
          </p>

          {/* Logos: จัดเรียงโลโก้แบบแนวนอน และแสดงชื่อโลโก้เล็กๆ ใต้ไอคอน */}
          <div className="flex flex-wrap items-center justify-start gap-12">
            {partnerLogos.map(({ name, Icon, showName }) => (
              <div
                key={name}
                className="flex flex-col items-center opacity-30 hover:opacity-100 transition duration-300"
              >
                <Icon className="w-6 h-6 text-gray-400" />
                {showName && (
                  <span className="text-xs text-gray-400 mt-1">{name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
