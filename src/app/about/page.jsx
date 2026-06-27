"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
const aboutPage = () => {
  const skills = [
    { name: "TypeScript", img: "/skills/typescript.png" },
    { name: "JavaScript", img: "/skills/js.png" },
    { name: "Next.js", img: "/skills/next-js.png" },
    { name: "React", img: "/skills/physics.png" },
    { name: "Node.js", img: "/skills/node-js.png" },
    { name: "MongoDB", img: "/skills/database.png" },
    { name: "SQL", img: "/skills/sql.png" },
    { name: "PostgreSQL", img: "/skills/post.png" },
    { name: "Prisma", img: "/skills/prisma.png" },
    { name: "Tailwind CSS", img: "/skills/tailwind.png" },
    { name: "Bootstrap", img: "/skills/bootstrap.png" },
    { name: "Framer Motion", img: "/skills/framer.png" },
    { name: "Docker", img: "/skills/docker.png" },

    { name: "Cloudinary", img: "/skills/cloudinary.png" },
  ];
  return (
    <motion.div
      animate={{ y: 0 }}
      initial={{ y: "-200vh" }}
      transition={{ duration: "1" }}
      className=" flex flex-col  lg:h-full md:h-full"
    >
      {/* upper  */}
      <div className=" flex flex-row lg:flex-3  md:flex-1  gap-4 p-8 md:p-12 lg:px-20  lg:py-10  md:gap-6  ">
        {/* up[per] */}
        <div className=" lg:flex-3 md:flex-2 lg:items-center  lg:gap-4 flex flex-col">
          <h1 className="text-3xl lg:text-5xl  font-bold mb-2">My Journey</h1>
          <p className="lg:text-lg">
            I started my web development journey in 2023 with HTML, CSS, and
            JavaScript, learning the fundamentals of how websites are built.
            Over time, I moved into modern technologies like React, Next.js, and
            Node.js, and began building full-stack projects that I could deploy
            and share. What started as simple curiosity has now grown into a
            focused path toward becoming a full-stack developer, where I
            continue to learn, build, and improve every day.
          </p>
        </div>
        {/* bottom -left */}
        <div className="hidden  md:flex md:flex-1  relative ">
          <Image
            src="/about.png"
            fill
            alt=""
            className=" absolute object-cover"
          />
        </div>
      </div>
      {/* right  */}

      <div className="lg:flex-2 md:flex-1 lg:p-10 md:p-12">
        {/*  */}

        {/*  */}
        <h1 className="text-3xl px-4 font-bold my-2">Skills </h1>
        <div className="grid grid-cols-4 md:grid-cols-9  gap-2 md:gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/10 hover:scale-105 transition"
            >
              <img
                src={skill.img}
                alt={skill.name}
                className="w-12 h-12 object-contain"
              />
              <p className="text-sm text-center">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default aboutPage;
