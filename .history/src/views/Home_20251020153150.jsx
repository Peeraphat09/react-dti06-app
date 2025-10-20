import React from "react";
// สมมติว่าไฟล์รูปภาพของคุณอยู่ที่ path ตามที่ระบุ และคุณมีการตั้งค่า Link จาก react-router-dom
import Img1 from "../assets/ImgH/Img1.png";
import Img2 from "../assets/ImgH/Img2.png";
import Img3 from "../assets/ImgH/Img3.png";
import Img4 from "../assets/ImgH/Img4.png";
import { Link } from "react-router-dom";

export default function Home() {
  // กำหนดสีเขียวอ่อนสำหรับพื้นหลัง (#91FFB2) และสีเข้มสำหรับข้อความและปุ่ม (#333333)
  const mainText = "text-[#333333]";
  const mainBg = "bg-[#91FFB2]";

  return (
    <>
      {/* 1. Main Container: ใช้ min-h-screen และสีพื้นหลัง */}
      <div
        style={{ fontFamily: "Roboto Mono" }}
        className={`w-full min-h-screen flex flex-col ${mainBg}`}
      >
        {/* 2. Top Section: ใช้ Grid Layout เพื่อจัดวางเนื้อหาและภาพใน 3 คอลัมน์ (ตามภาพ: ซ้าย, กลาง, ขวา) */}
        <div className="w-10/12 mx-auto flex-grow grid grid-cols-1 lg:grid-cols-3 gap-8 py-16 md:py-20">
          {/* Column 1: ข้อความและภาพพรีวิวเล็ก (Img1, Img2) */}
          <div className="lg:col-span-1 flex flex-col justify-start">
            {/* Header Text */}
            <div className="mb-10">
              <h1
                className={`text-3xl md:text-5xl font-bold ${mainText} leading-tight`}
              >
                My Web Design by
              </h1>
              <h1
                className={`text-3xl md:text-5xl font-bold ${mainText} leading-tight`}
              >
                React + TailwindCSS
              </h1>
            </div>

            {/* Description Text */}
            <div className="mb-12 max-w-md">
              <p className={`text-lg ${mainText}`}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus
                imperdiet sed id elementum. Quam vel aliquam sit vulputate.
              </p>
            </div>

            {/* Follow Me Button: ปรับ class ให้ปุ่มกลมขึ้นและมีระยะห่างตามภาพ */}
            <div className="mb-16">
              <a
                href="#"
                // rounded-full ให้ขอบโค้งมน, py-4 px-10 ให้ปุ่มใหญ่และยาวขึ้น
                className="bg-[#333333] text-white text-xl rounded-full py-4 px-10 hover:bg-[#282828] transition duration-300"
              >
                Follow Me
              </a>
            </div>

            {/* Preview Images: Img1 และ Img2 */}
            <div className="flex flex-col gap-5">
              {/* ใช้ w-full เพื่อให้ภาพเต็มความกว้างของคอลัมน์ */}
              <Link to={"/mypagea"}>
                <img
                  src={Img1}
                  alt="MyPage A Preview"
                  className="w-full h-auto object-cover rounded-lg shadow-lg"
                />
              </Link>
              <Link to={"/mypageb"}>
                <img
                  src={Img2}
                  alt="MyPage B Preview"
                  className="w-full h-auto object-cover rounded-lg shadow-lg"
                />
              </Link>
            </div>
          </div>

          {/* Column 2: ภาพใหญ่ (Img3) */}
          <div className="lg:col-span-1 flex justify-center items-start lg:mt-32">
            <Link to={"/mypagec"}>
              {/* w-full และ max-h-[80vh] เพื่อควบคุมขนาดภาพให้พอดีกับความสูง */}
              <img
                src={Img3}
                alt="MyPage C Preview"
                className="w-full max-w-sm lg:max-w-none h-auto object-cover rounded-lg shadow-xl"
              />
            </Link>
          </div>

          {/* Column 3: ภาพแคบ (Img4) */}
          <div className="lg:col-span-1 flex justify-center items-start">
            <Link to={"/mypaged"}>
              {/* w-full และ max-w-xs เพื่อให้ภาพแคบกว่าภาพอื่น */}
              <img
                src={Img4}
                alt="MyPage D Preview"
                className="w-full max-w-xs h-auto object-cover rounded-lg shadow-xl"
              />
            </Link>
          </div>
        </div>

        {/* 3. Footer Section: ส่วนล่างสุด */}
        <div className="w-full text-center py-6 text-sm md:text-base border-t border-gray-400/50">
          <p className={mainText}>
            (รูปและเนื้อหาทั้งหมดใช้เพื่อการศึกษาเท่านั้น)
          </p>
          <p className={mainText}>Created by NinniN SAU</p>
          <p className={mainText}>Copyright © 2025 WoW WoW WoW</p>
        </div>
      </div>
    </>
  );
}
