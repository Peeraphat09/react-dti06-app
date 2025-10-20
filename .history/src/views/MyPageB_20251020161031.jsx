import React from "react";
import Myprofile from "../assets/ImgB/Myprofile.png";
import { FaLinkedin, FaBehance, FaTwitter, FaDropbox } from "react-icons/fa";
import { SiClickup, SiPaychex } from "react-icons/si";
import { TbBrandElastic } from "react-icons/tb";
import { FaStripe } from "react-icons/fa6";

export default function MyPageB() {
  const buttonGradient = "linear-gradient(180deg,#34b027,#22a20b)";
  const darkOliveBg = "bg-[#181818]"; // พื้นหลังเข้มอมเขียวตามภาพ
  
  const partnerLogos = [
    { name: "ClickUp", Icon: SiClickup },
    { name: "Dropbox", Icon: FaDropbox },
    { name: "PAYCHEX", Icon: SiPaychex },
    { name: "elastic", Icon: TbBrandElastic },
    { name: "stripe", Icon: FaStripe },
  ];

  return (
    // 1. พื้นหลังหลัก: ใช้สีเข้มอมเขียวตามภาพ
    <div className={`w-full min-h-screen ${darkOliveBg} text-white font-sans flex flex-col items-center`}>
      
      {/* ======================= 1. Navbar Section (กล่องลอยสีดำ) ======================= */}
      <div className="w-full flex justify-center pt-8 absolute z-10">
        <nav 
          // Navbar: พื้นหลังดำ, ขอบมนเล็กน้อย, และเพิ่มเงา
          className="bg-black rounded-lg px-6 py-3 max-w-fit shadow-lg shadow-black/70"
        >
          <div className="flex items-center justify-between gap-10">
            {/* Menu Links: ใช้ text-sm และจัดเรียงให้ชิดกันเล็กน้อย */}
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Home</a>
              <a href="#" className="hover:text-white transition-colors">Case Studies</a>
              <a href="#" className="hover:text-white transition-colors">Testimonials</a>
              <a href="#" className="hover:text-white transition-colors">Recent work</a>
              <a href="#" className="hover:text-white transition-colors">Get In Touch</a>
            </div>
            
            {/* Social Icons: ใช้ text-base */}
            <div className="flex items-center gap-3 text-gray-400 text-base">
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
              className="text-black font-semibold