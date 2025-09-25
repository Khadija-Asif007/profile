"use client";
import Image from "next/image";
import React from "react";

const Home = () => {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Top Line Navbar Style */}
      <header className="flex items-center justify-between px-8 py-4 shadow bg-white">
        {/* Left side pic */}
        <div className="flex items-center space-x-3">
          <Image
            src="/profile.jpg"
            alt="Profile"
            width={50}
            height={50}
            className="rounded-full"
          />
        </div>

        {/* Center name */}
        <h1 className="text-2xl font-bold text-gray-800 text-center flex-grow">
          Khadija Asif
        </h1>
      </header>

      {/* Intro Paragraph */}
      <div className="flex-grow flex items-start justify-center px-6 text-center mt-8">
        <p className="max-w-2xl text-gray-600 text-lg">
          Hello! I’m Khadija Asif, a passionate web developer with a focus on
          building clean, modern, and responsive applications. I enjoy turning
          ideas into reality through code, and I’m constantly learning new
          technologies to enhance my skills. This portfolio is a glimpse of my
          journey in the world of web development.
        </p>
      </div>
    </main>
  );
};

export default Home;
