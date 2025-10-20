// **********************************
// ส่วนที่ 1: Navbar และ Hero Section
// **********************************

import React from "react";
import img1 from "../assets/ImgC/img1.png"; // Hero Image
import img2 from "../assets/ImgC/img3.png"; // About Image
import { FaLinkedin, FaGithub, FaXTwitter, FaInstagram } from "react-icons/fa6";

export default function MyPageC() {
  // สีที่ใช้บ่อย
  const primaryBlue = "text-[#3b6bf0]";
  const darkBlueBg = "bg-[#07124a]";

  // สีปุ่ม CONTACT ME
  const contactButtonBg = "bg-[#3b6bf0]";

  return (
    // Body Background: ใช้สีน้ำเงินเข้ม
    <div className={`w-full min-h-screen ${darkBlueBg} text-white font-sans`}>
      {/* 1. Top Navbar */}
      {/* ใช้พื้นหลังโปร่งใส (darkBlueBg) และเพิ่มเส้นขอบสีน้ำเงินด้านล่าง */}
      <div className="w-full bg-transparent">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex items-center justify-between py-5 relative">
            {/* Logo/ชื่อ: CHANINTORN CHALERMSUK */}
            <div
              // เพิ่มเส้นขอบซ้ายสีน้ำเงิน และ padding-left
              className={`text-sm font-bold text-white pl-4 border-l-4 border-[#3b6bf0]`}
            >
              CHANINTORN CHALERMSUK
            </div>

            {/* Menu Links */}
            <nav className="flex gap-8 text-sm font-bold text-white">
              <a href="#work" className="hover:text-[#3b6bf0] transition">
                Work
              </a>
              <a href="#about" className="hover:text-[#3b6bf0] transition">
                About
              </a>
              <a href="#contact" className="hover:text-[#3b6bf0] transition">
                Contact
              </a>
            </nav>

            {/* เส้นขอบสีน้ำเงินใต้ Navbar (ใช้ div ลอยอยู่ด้านล่าง) */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#3b6bf0]" />
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-24">
        {" "}
        {/* เพิ่ม py ให้เยอะขึ้น */}
        {/* 2. Hero Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start mb-24">
          {/* Left: Text, Button, Icons */}
          <div className="order-2 md:order-1">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              HI, I AM
              <br />
              <span className={primaryBlue}>CHANINTORN C.</span>{" "}
              {/* ใช้สีน้ำเงิน */}
            </h1>

            {/* Subtext */}
            <p className="text-gray-300 max-w-lg mb-8">
              นักพัฒนาเว็บไซต์ฟรอนท์เอนด์จากประเทศไทย
              <br />
              ที่มีความหลงใหลในการสร้าง
              เว็บไซต์ที่เข้าถึงได้และเป็นมิตรกับผู้ใช้
            </p>

            <div className="flex items-center gap-4">
              {/* CONTACT ME Button */}
              <button
                className={`${contactButtonBg} text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-[#325ecf] transition`}
              >
                CONTACT ME
              </button>

              {/* Social Icons (ไม่เป็นวงกลมและมีสีเดียวกับข้อความ) */}
              <div className="flex items-center gap-3 text-gray-400 text-2xl">
                <FaLinkedin className="hover:text-white transition cursor-pointer" />
                <FaGithub className="hover:text-white transition cursor-pointer" />
              </div>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="flex justify-center md:justify-end order-1 md:order-2">
            {/* Image Container: มีขอบโค้งมนและ Shadow เล็กน้อย */}
            <div className="w-80 md:w-[420px] rounded-xl overflow-hidden shadow-2xl shadow-black/50">
              <img
                src={img1}
                alt="hero"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
        {/* ********** ลบโค้ดเดิมที่ไม่ใช้ในส่วนนี้ออกไป ********** */}
        {/* ********** ส่วนที่เหลือ (About, Capabilities, Experience, Contact) ********** เราจะมาแก้ไขในขั้นตอนต่อไปครับ (ตอนนี้โค้ดเดิมยังไม่ถูกลบออกไปทั้งหมด)
         */}
      </div>

      {/* ... (โค้ดส่วน About, Capabilities, Experience, Contact เดิม) ... */}
    </div>
  );
}
