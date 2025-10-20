import React from "react";
// สมมติว่าไฟล์รูปภาพ Hello.png และ Profile.png ของคุณอยู่ที่ path ตามที่ระบุ
import Hello from "../assets/ImgA/Hello.png";
import Profile from "../assets/ImgA/Profile.png";
import { FaGithub, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function MyPageA() {
  // สร้างสีเขียว Neon/Teal ที่ใช้บ่อยๆ เป็นตัวแปร Tailwind เพื่อความสะดวก
  const neonTeal = "text-[#01D5A2]";
  const neonBorder = "border-[#01D5A2]";

  return (
    <>
      {/* 1. Main Container: ใช้ min-h-screen แทน h-lvh เพื่อให้ครอบคลุมหน้าจอและเผื่อเนื้อหาเพิ่มได้ */}
      <div className="w-full min-h-screen flex flex-col items-center bg-black pt-8 pb-16">
        {/* 2. Navbar/Menu Section */}
        <div
          // ในภาพดูเหมือนใช้ฟอนต์ที่เรียบง่ายกว่า Monomaniac One แต่ใช้ตามที่คุณกำหนดมาได้ครับ
          style={{ fontFamily: "Monomaniac One" }}
          // ใช้ w-10/12 หรือ max-w-6xl (หรือตามขนาดที่ต้องการ) และจัดให้ navbar อยู่ตรงกลางของ container
          className="w-10/12 mx-auto flex items-center justify-between"
        >
          {/* Menu Links: จัดซ้าย */}
          <div className="flex gap-10 text-base md:text-lg">
            {/* ปรับแก้ข้อความ 'About' เป็น 'About Me' และเพิ่มการเปลี่ยนสีเมื่อ hover */}
            <a href="#" className="text-white hover:text-green-400 transition">
              Portfolio
            </a>
            <a href="#" className="text-white hover:text-green-400 transition">
              About Me
            </a>
            <a href="#" className="text-white hover:text-green-400 transition">
              Get In Touch
            </a>
          </div>

          {/* Hello Logo: จัดกลาง */}
          <div className="hidden md:flex justify-center flex-grow">
            {/* ปรับขนาดให้เล็กลงหน่อยและใช้สีเดียวกับข้อความ Freelance Web Developer ถ้าเป็นไปได้ */}
            <img
              src={Hello}
              alt="hello"
              className={`w-12 md:w-16 ${neonTeal}`}
            />
          </div>

          {/* Social Icons: จัดขวา */}
          <div className="text-white flex gap-5 text-xl md:text-2xl">
            {/* เพิ่ม hover effect ให้ไอคอน */}
            <FaGithub className="hover:text-green-400 transition cursor-pointer" />
            <FaInstagram className="hover:text-green-400 transition cursor-pointer" />
            <FaTwitter className="hover:text-green-400 transition cursor-pointer" />
            <FaLinkedin className="hover:text-green-400 transition cursor-pointer" />
          </div>
        </div>

        {/* 3. Main Text and Profile Image Section */}
        {/* ปรับให้ส่วนนี้อยู่ตรงกลางของพื้นที่ที่เหลือ */}
        <div
          style={{ fontFamily: "Monomaniac One" }}
          // ใช้ flex-grow เพื่อให้ div นี้ขยายและดันเนื้อหาไปตรงกลาง
          className="flex-grow flex justify-center items-center w-full mt-10"
        >
          <div className="text-center max-w-full px-4">
            {/* ชื่อ: ปรับขนาดให้ใหญ่ขึ้น */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4">
              Somrak Sudyodjing
            </h1>

            {/* ตำแหน่ง: ปรับขนาดและใช้สีเขียว Neon */}
            <h1
              className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl ${neonTeal} mb-4`}
            >
              Freelance Web Developer
            </h1>

            {/* ที่ตั้ง: ปรับขนาด */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white mb-12">
              Based In THAILAND
            </h1>

            {/* Profile Image */}
            <div className="flex justify-center mt-12">
              {/* ปรับขนาด (w-48), ทำให้เป็นวงกลม (rounded-full), และใช้ขอบสีเขียวตามภาพ (border-4 ${neonBorder}) */}
              <img
                src={Profile}
                alt="profile"
                className={`w-40 sm:w-48 md:w-56 rounded-full border-4 ${neonBorder} shadow-lg shadow-[#01D5A2]/50 object-cover`}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
