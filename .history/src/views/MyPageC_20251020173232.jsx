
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

              {/* Social Icons */}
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
              <div
                style={{ fontFamily: "Prompt" }}
                className="flex items-center gap-4 mb-12"
              >
                {" "}
                <button className="relative bg-[#7A99E9] text-[#222222] px-5 pr-10 py-2 rounded-full text-sm overflow-visible">
                  DOWNLOAD RESUME
                  <span
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-black rounded-full"
                    aria-hidden="true"
                  />
                </button>
                {/* Social Icons */}
                <div className="w-9 h-9 rounded-full bg-[#222222] flex items-center justify-center text-[#7A99E9]">
                  <FaLinkedin />
                </div>
                <div className="w-9 h-9 rounded-full bg-[#222222] flex items-center justify-center text-[#7A99E9]">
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
        <div className="w-full h-[2px] my-12 bg-[#484848]"></div>
        {/* ======================= Capabilities Section ======================= */}
        <section className="mb-24">
          {" "}
          {/* ปรับ mb ให้สอดคล้องกับส่วนอื่นๆ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            {/* Left: Heading */}
            <div
              // ใช้ Bebas Neue สำหรับหัวข้อ
              style={{ fontFamily: "Bebas Neue" }}
            >
              <h3 className="font-extrabold text-3xl md:text-4xl">
                MY CAPABILITIES
              </h3>
            </div>

            {/* Right: Text and Tags */}
            <div style={{ fontFamily: "Prompt" }} className="md:col-span-1">
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                {" "}
                {/* ปรับสี/ระยะห่าง */}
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
                  // Tags: ปรับสีข้อความเป็นสีขาวและเพิ่ม hover effect
                  <div
                    key={x}
                    className="border border-[#1a234f] rounded-full px-4 py-2 text-sm text-white font-medium hover:border-[#7A99E9] transition"
                  >
                    {x}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* Divider */}
        <div className="w-full h-[1px] my-16 bg-[#1a234f]"></div>
        {/* ======================= Experience Section ======================= */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            {/* Left: Heading */}
            <div
              // ใช้ Bebas Neue สำหรับหัวข้อ
              style={{ fontFamily: "Bebas Neue" }}
            >
              <h3 className="text-3xl md:text-4xl font-extrabold">
                MY EXPERIENCE
              </h3>
            </div>

            {/* Right: Experience List */}
            <div style={{ fontFamily: "Prompt" }} className="text-gray-300">
              {/* Job 1: Freelance Developer */}
              <div className="mb-8 border-b border-[#1a234f] pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-2xl font-semibold text-white">
                      Freelance Developer
                    </h4>
                    {/* รายละเอียด */}
                    <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                      พัฒนาและปรับปรุงส่วนติดต่อผู้ใช้สำหรับเว็บแอปพลิเคชันโดยใช้
                      React.js ทำงานร่วมกับทีม ออกแบบ UX/UI
                      เพื่อสร้างประสบการณ์ผู้ใช้ที่น่าประทับใจปรับปรุงความเร็วในการโหลด
                      เว็บไซต์ด้วยเทคนิคการเพิ่มประสิทธิภาพต่างๆร่วมพัฒนาและดูแลไลบรารีคอมโพเนนต์ภายใน
                      องค์กร
                    </p>
                  </div>
                  {/* วันที่: สีน้ำเงินอ่อนและบังคับให้เป็นบรรทัดเดียว */}
                  <div className="text-sm font-medium text-[#7A99E9] min-w-max ml-4 whitespace-nowrap">
                    Nov 2023 – Present
                  </div>
                </div>
              </div>

              {/* Job 2: Front-End Intern */}
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-2xl font-semibold text-white">
                      Front-End Intern
                    </h4>
                    {/* รายละเอียด */}
                    <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                      พัฒนาเว็บไซต์ลูกค้าโดยใช้ HTML, CSS และ JavaScript
                      ช่วยปรับปรุงการเข้าถึง (Accessibility)
                      ของเว็บไซต์ให้สอดคล้องกับมาตรฐาน WCAG
                      ทำงานร่วมกับทีมแบ็คเอนด์เพื่อเชื่อมต่อ API
                    </p>
                  </div>
                  {/* วันที่: สีน้ำเงินอ่อนและบังคับให้เป็นบรรทัดเดียว */}
                  <div className="text-sm font-medium text-[#7A99E9] min-w-max ml-4 whitespace-nowrap">
                    Sep 2023 – Nov 2023
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Divider */}
        <div className="w-full h-[1px] my-16 bg-[#1a234f]"></div>
        {/* Divider คั่น Section ถัดไป */}
        <div className="w-full h-[1px] my-16 bg-[#1a234f]"></div>
        {/* Contact */}
        <section id="contact" className="mb-10">
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
            LET'S CONNECT
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <p className="text-gray-300 mb-2">
                Say hello at{" "}
                <span className="font-medium">bank03124@gmail.com</span>
              </p>
              <p className="text-gray-300 mb-4">
                For more info, here's my resume
              </p>

              <div className="flex items-center gap-3 mt-4">
                <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-gray-300">
                  <FaLinkedin />
                </div>
                <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-gray-300">
                  <FaGithub />
                </div>
                <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-gray-300">
                  <FaXTwitter />
                </div>
                <div className="w-9 h-9 rounded-full bg-[#0f1a44] flex items-center justify-center text-gray-300">
                  <FaInstagram />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <form className="w-full max-w-md space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Name
                  </label>
                  <input
                    className="w-full bg-[#0b133a] px-4 py-3 rounded placeholder:text-gray-600"
                    placeholder="Name"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Email
                  </label>
                  <input
                    className="w-full bg-[#0b133a] px-4 py-3 rounded placeholder:text-gray-600"
                    placeholder="Email"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Subject
                  </label>
                  <input
                    className="w-full bg-[#0b133a] px-4 py-3 rounded placeholder:text-gray-600"
                    placeholder="Subject"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Message
                  </label>
                  <textarea
                    className="w-full bg-[#0b133a] px-4 py-3 rounded h-36 placeholder:text-gray-600"
                    placeholder="Message"
                  />
                </div>

                <div className="flex">
                  <button
                    type="button"
                    className="bg-[#7aa3ff] px-6 py-2 rounded-full text-black"
                  >
                    SUBMIT
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
        <div className="w-full h-[2px] my-12 bg-[#484848]"></div>
        <footer className="text-center text-sm text-gray-400 py-6">
          © 2025 Created by SAU-Dev-Team
        </footer>
        <div className="w-full h-[2px] my-12 bg-[#484848]"></div>
      </div>
    </div>
  );
}
