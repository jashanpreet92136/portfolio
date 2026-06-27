"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
const homePage = () => {
  return (
    <motion.div
      animate={{ y: 0 }}
      initial={{ y: "-200vh" }}
      transition={{ duration: "1" }}
      className="h-screen"
    >
      <div className=" md:px-22 flex md:gap-8 px-2 sm:gap-4 h-full  md:h-[calc(100vh-54px)] md:flex-row lg:flex-row flex-col lg:mt-8 mt-2 0">
        <div className="  flex-1 lg:flex-2 relative md:h-full h-1/2 w-screen ">
          <Image
            src="/heroine.png"
            alt=""
            fill
            className="   lg:ml-16 md:ml-8  object-contain lg:object-contain md:object-cover"
          />
        </div>
        <div className="lg:flex-3 md:p-8   flex-1 p-2 md:items-center lg:gap-6 md:gap-4 justify-center md:flex md:flex-col  pl-4  ">
          <h1 className=" lg:text-4xl md:text-4xl font-bold">
            Crafting modern web experiences with React & Next.js
          </h1>
          <p className="md:text-sm lg:text-lg text-xs mt-2 ">
            Welcome to my portfolio. I am a full-stack developer passionate
            about building responsive and user-friendly web applications. I work
            with technologies like React, Next.js, Node.js, MongoDB, Prisma, and
            PostgreSQL. I enjoy turning ideas into real-world projects with
            clean UI and solid backend logic. This portfolio showcases my
            projects, skills, and learning journey as I continue growing as a
            developer.
          </p>
          <div className="flex mt-4  md:gap-4  gap-2 lg:gap-8">
            <Link
              href="/portfolio"
              className="border-md border-2 text-xs p-1 md:text-sm lg:text-md border-black lg:p-2 md:p-2 text-white bg-black rounded-md"
            >
              View my work
            </Link>
            <Link
              href="/contact"
              className="border-md border-2   text-xs p-1 md:text-sm lg:text-md lg:p-2 md:p-2 border-black rounded-md"
            >
              Contact me
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default homePage;
