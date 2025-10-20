import React from "react";
import img1 from "../assets/ImgC/img1.png"; // Hero Image
import img2 from "../assets/ImgC/img2.png"; // About Image

import { FaLinkedin, FaGithub, FaXTwitter, FaInstagram } from "react-icons/fa6";

export default function MyPageC() {
  // === Colors & Styles ===
  const primaryBlue = "text-[#7A99E9]"; // สีน้ำเงินอ่อนสำหรับไฮไลท์
  const darkBlueBg = "bg-[#07124a]"; // พื้นหลังสีน้ำเงินเข้ม
  const contactButtonBg = "bg-[#7A99E9]"; // สีปุ่มหลัก
  const dividerClass = "w-full h-[1px] my-16 bg-[#1a234f]"; // Divider ที่บางลง

  return (
    // Body Background
    <div className={`w-full min-h-screen ${darkBlueBg} text-white font-sans`}>
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* ======================= 1. Top Navbar ======================= */}
        <div className="w-full bg-transparent">
          <div className="flex items-center justify-between py-5 relative">
            
            {/* Logo/ชื่อ */}
            <div
              style={{ fontFamily: "Bebas Neue" }}
              className={`text-2xl text-white pl-4 border-l-4 border-[#7A99E9]`} // ปรับขนาด
            >
              CHANINTORN CHALERMSUK {/* ใช้ชื่อตามภาพแรก */}
            </div>

            {/* Menu Links (Work About Contact) */}
            <nav
              style={{ fontFamily: "Inter" }}
              className="flex gap-8 text-sm font-bold text-white"
            >
              <a href="#work" className="hover:text-[#7A99E9] transition">Work</a>
              <a href="#about" className="hover:text-[#7A99E9] transition">About</a>
              <a href="#contact" className="hover:text-[#7A99E9] transition">Contact</a>
            </nav>
            {/* Underline */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#7A99E9]" />
          </div>
        </div>
        
        {/* ======================= 2. Hero Section ======================= */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center pt-20 pb-16">
          
          {/* Left: Text, Button, Icons */}
          <div
            style={{ fontFamily: "Bebas Neue" }}
            className="order-2 md:order-1"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
              HI, I AM
              <br />
              <span className={primaryBlue}>CHANINTORN C.</span> {/* ใช้ชื่อตามภาพแรก */}
            </h1>

            {/* Subtext */}
            <p
              style={{ fontFamily: "Prompt" }}
              className="text-gray-300 max-w-lg mb-8 text-base"
            >
              นักพัฒนาเว็บไซต์ฟรอนท์เอนด์จากประเทศไทย
              <br />
              ที่มีความหลงใหลในการสร้าง
              เว็บไซต์ที่เข้าถึงได้และเป็นมิตรกับผู้ใช้
            </p>

            <div className="flex items-center gap-4">
              {/* CONTACT ME Button */}
              <button className={`relative ${contactButtonBg} text-black px-6 pr-10 py-3 rounded-full text-sm font-semibold overflow-visible hover:bg-[#6c85c2] transition`}>
                CONTACT ME
                {/* วงกลมดำ */}
                <span
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-black rounded-full"
                  aria-hidden="true"
                />
              </button>

              {/* Social Icons (ปรับให้เป็นวงกลมเข้มและสีไอคอนน้ำเงินอ่อน) */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-[#7A99E9]">
                  <FaLinkedin />
                </div>
                <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-[#7A99E9]">
                  <FaGithub />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="flex justify-center md:justify-end order-1 md:order-2">
            {/* Image Container: มีขอบโค้งมนและ Shadow เล็กน้อย */}
            <div className="w-80 md:w-[420px] rounded-2xl overflow-hidden shadow-2xl shadow-black/50"> {/* ปรับเป็น rounded-2xl */}
              <img
                src={img1}
                alt="hero"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
        
        {/* ======================= Divider ======================= */}
        <div className={dividerClass}></div>

        {/* ======================= 3. About Section ======================= */}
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

            {/* Right Column: Text, Button, Icons */}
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
              <div
                style={{ fontFamily: "Prompt" }}
                className="flex items-center gap-4 mb-12"
              >
                <button className={`relative ${contactButtonBg} text-black px-5 pr-10 py-2 rounded-full text-sm font-semibold overflow-visible hover:bg-[#6c85c2] transition`}>
                  DOWNLOAD RESUME
                  {/* วงกลมดำ */}
                  <span
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-black rounded-full"
                    aria-hidden="true"
                  />
                </button>
                {/* Social Icons */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-[#7A99E9]">
                    <FaLinkedin />
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-[#7A99E9]">
                    <FaGithub />
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-[#7A99E9]">
                    <FaXTwitter />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4. About Image (เต็มความกว้างด้านล่าง) */}
          <div className="w-full mt-10 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
            <img
              src={img2}
              alt="About Me"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </section>
        
        {/* ======================= Divider ======================= */}
        <div className={dividerClass}></div>

        {/* ======================= 4. Capabilities Section ======================= */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            
            {/* Left: Heading */}
            <div>
              <h3 
                className="text-3xl md:text-4xl font-extrabold"
                style={{ fontFamily: "Bebas Neue" }} // ใช้ฟอนต์ Bebas Neue
              >
                MY CAPABILITIES
              </h3>
            </div>
            
            {/* Right: Text and Tags */}
            <div style={{ fontFamily: "Prompt" }} className="md:col-span-1">
              <p className="text-sm text-gray-300 mb-4">
                ผมมองหาโอกาสในการเพิ่มทักษะใหม่ๆ อยู่เสมอ
                ทั้งการพัฒนาฟรอนท์เอนด์ แบล็กเอนต์ การ ออกแบบ UX/UI ฐานข้อมูล
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "HTML",
                  "CSS",
                  "JAVASCRIPT",
                  "FLUTTER",
                  "DART",
                  "IoT",
                  "REACT",
                  "DATABASE",
                ].map((x) => (
                  // Tags: มีขอบบางๆ และสีข้อความตามภาพ
                  <div
                    key={x}
                    className="border border-[#1a234f] rounded-full px-4 py-2 text-sm text-gray-400 font-medium hover:border-[#7A99E9] transition"
                  >
                    {x}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        
        {/* ======================= Divider ======================= */}
        <div className={dividerClass}></div>

        {/* ======================= 5. Experience Section ======================= */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            
            {/* Left: Heading */}
            <div>
              <h3 
                className="text-3xl md:text-4xl font-extrabold"
                style={{ fontFamily: "Bebas Neue" }} // ใช้ฟอนต์ Bebas Neue
              >
                MY EXPERIENCE
              </h3>
            </div>
            
            {/* Right: Experience List */}
            <div style={{ fontFamily: "Prompt" }} className="text-gray-300 md:col-span-1">
              
              {/* Job 1 */}
              <div className="mb-8 border-b border-[#1a234f] pb-4"> {/* เพิ่มเส้นแบ่ง */}
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-2xl font-semibold text-white">Freelance Developer</h4>
                    <p className="text-sm text-gray-400 mt-1">
                      พัฒนาและปรับปรุงเว็บไซต์สำหรับเว็บแอปพลิเคชันโดยใช้ React.js
                    </p>
                  </div>
                  <div className="text-sm font-medium text-[#7A99E9] min-w-max ml-4"> {/* ใช้สีน้ำเงิน */}
                    Nov 2023 – Present
                  </div>
                </div>
              </div>

              {/* Job 2 */}
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-2xl font-semibold text-white">Front-End Intern</h4>
                    <p className="text-sm text-gray-400 mt-1">
                      พัฒนา UI/UX และเพิ่มประสิทธิภาพการเข้าถึงตามมาตรฐาน WCAG
                    </p>
                  </div>
                  <div className="text-sm font-medium text-[#7A99E9] min-w-max ml-4"> {/* ใช้สีน้ำเงิน */}
                    Sep 2023 – Nov 2023
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* ======================= Divider ======================= */}
        <div className={dividerClass}></div>

        {/* ======================= 6. Contact Section ======================= */}
        <section id="contact" className="mb-24">
          <h3 
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8"
            style={{ fontFamily: "Bebas Neue" }} // ใช้ฟอนต์ Bebas Neue
          >
            LET'S CONNECT
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            
            {/* Left: Contact Info & Icons */}
            <div style={{ fontFamily: "Prompt" }} className="md:col-span-1">
              <p className="text-gray-300 mb-2 text-lg">
                Say hello at{" "}
                <span className="font-medium text-white hover:text-[#7A99E9] transition">bank03124@gmail.com</span>
              </p>
              <p className="