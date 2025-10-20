
import React from "react";
import img1 from "../assets/ImgC/img1.png"; // Hero Image
import img2 from "../assets/ImgC/img2.png"; // About Image

import { FaLinkedin, FaGithub, FaXTwitter, FaInstagram } from "react-icons/fa6";

export default function MyPageC() {
  const primaryBlue = "text-[#3b6bf0]";
  const darkBlueBg = "bg-[#07124a]";
  const contactButtonBg = "bg-[#3b6bf0]";
  const dividerClass = "w-full h-[2px] my-16 bg-[#1a234f]";

  return (
    // Body Background
    <div className={`w-full min-h-screen ${darkBlueBg} text-white font-sans`}>
      {/* 1. Top Navbar */}
      <div className="w-full bg-transparent">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex items-center justify-between py-5 relative">
            {/* Logo */}
            <div
              style={{ fontFamily: "Bebas Neue" }}
              className={`text-3xl text-white pl-4 border-l-4 border-[#3b6bf0]`}
            >
              Peeraphat
            </div>

            {/* Menu Links */}
            <nav
              style={{ fontFamily: "Inter" }}
              className="flex gap-8 text-sm font-bold text-white"
            >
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
            {/* Underline */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#3b6bf0]" />
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-24">
        {" "}
        {/* 2. Hero Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start mb-24">
          {/* Left: Text, Button, Icons */}
          <div
            style={{ fontFamily: "Bebas Neue" }}
            className="order-2 md:order-1"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              HI, I AM
              <br />
              <span> Peeraphat k. </span>
            </h1>

            {/* Subtext */}
            <p
              style={{ fontFamily: "Prompt" }}
              className="text-gray-300 max-w-lg mb-8"
            >
              นักพัฒนาเว็บไซต์ฟรอนท์เอนด์จากประเทศไทย
              <br />
              ที่มีความหลงใหลในการสร้าง
              เว็บไซต์ที่เข้าถึงได้และเป็นมิตรกับผู้ใช้
            </p>

            <div className="flex items-center gap-4">
              {/* CONTACT ME Button */}
              <button className="relative bg-[#3b6bf0] text-black px-6 pr-10 py-3 rounded-full text-sm font-semibold overflow-visible">
                CONTACT ME
                <span
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-black rounded-full"
                  aria-hidden="true"
                />
              </button>

              {/* Social Icons (ไม่เป็นวงกลมและมีสีเดียวกับข้อความ) */}
              <div className="w-9 h-9 rounded-full bg-[#222222] flex items-center justify-center text-[#7A99E9]">
                <FaLinkedin />
              </div>
              <div className="w-9 h-9 rounded-full bg-[#222222] flex items-center justify-center text-[#7A99E9]">
                <FaGithub />
              </div>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="flex justify-center md:justify-end order-1 md:order-2">
            {/* Image Container: */}
            <div className="w-80 md:w-[420px] rounded-xl overflow-hidden shadow-2xl shadow-black/50">
              <img
                src={img1}
                alt="hero"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
        <div className={dividerClass}></div>
        {/* About Section */}
        <section id="about" className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            {/* Left Column: Heading */}
            <div className="md:col-span-1">
              <h3
                className="text-5xl md:text-6xl font-extrabold mb-4"
                style={{ fontFamily: "Bebas Neue", letterSpacing: "-1px" }}
              >
                ABOUT ME
              </h3>
            </div>

            {/* Right Column: Text, Button, Icons และ Image */}
            <div style={{ fontFamily: "Prompt" }} className="md:col-span-1">
              {/* 1. Main Text */}
              <p className="text-xl font-extrabold mb-8">
                ผมเป็นนักพัฒนาเว็บไซต์ฝั่งฟรอนท์เอนด์ที่ทำงานอยู่ในกรุงเทพฯ
                กำลังมองหาโอกาสที่น่าตื่นเต้นในการทำงานมีพื้นฐานการศึกษาด้านวิศวกรรมซอฟต์แวร์
              </p>

              {/* 2. Detail Text */}
              <p className="text-sm text-gray-300 mb-8 leading-relaxed">
                ชอบให้ความสำคัญกับการเข้าถึง (accessibility) เมื่อพัฒนาเว็บไซต์
                มีความกระตือรือร้นและอยากรู้ อยากเห็นเกี่ยวกับการแก้ปัญหาต่างๆ
                ปัจจุบันกำลังศึกษาเรียนรู้เกี่ยวกับ React.js และการออกแบบ
                เว็บไซต์เล็กน้อยเมื่อไม่ได้เขียนโปรแกรม ดิฉัน/ผมชอบเล่นฟุตบอล
                ถ่ายภาพ และเล่นเกม FIFA, Diablo
                กำลังเรียนรู้เพิ่มเติมเพื่อพัฒนาทักษะอยู่เสมอ
              </p>

              {/* 3. Button & Social Icons */}
              <div style={{ fontFamily: "Prompt" }} className="flex items-center gap-4 mb-12">
                {" "}
                <button className="relative bg-[#7A99E9] text-[#222222] px-5 pr-10 py-2 rounded-full text-sm overflow-visible">
                  DOWNLOAD RESUME
                  <span
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-black rounded-full"
                    aria-hidden="true"
                  />
                </button>
                {/* Social Icons */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-gray-300">
                    <FaLinkedin />
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-gray-300">
                    <FaGithub />
                  </div>
              </div>
            </div>
          </div>

          {/* 4. About Image */}
          <div className="w-full mt-10 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
            <img
              src={img2}
              alt="About Me"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
