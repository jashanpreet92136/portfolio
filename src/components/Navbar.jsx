"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const pathName = usePathname();
  const [open, setOpen] = useState(false);
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/portfolio", label: "Portfolio" },
    { path: "/contact", label: "Contact" },
  ];
  const top = {
    opened: {
      rotate: 45,
      backgroundColor: "rgb(255,255,255)",
    },
    closed: {
      rotate: 0,
    },
  };
  const bottom = {
    opened: {
      rotate: -45,
      backgroundColor: "rgb(255,255,255)",
    },
    closed: {
      rotate: 0,
    },
  };
  const middle = {
    closed: { opacity: 1 },
    opened: { opacity: 0 },
  };
  const links = {
    opened: {
      x: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
    closed: {
      x: "100vw",
    },
  };
  const items = {
    opened: {
      x: 0,
      opacity: 1,
    },
    closed: {
      x: "-8",
      opacity: 0,
    },
  };

  return (
    <div className="flex  justify-between lg:mx-auto  h-8 text-xl  mt-4 lg:w-[90%] md:mx-8 mx-4 md:w-full ">
      {/* links */}
      <div className="md:flex hidden  gap-4 w-1/3 items-center justify-center  ">
        {navLinks.map((item) => (
          <Link
            className={`${
              pathName === item.path ? "bg-black p-1 text-white rounded-md" : ""
            }`}
            key={item.label}
            href={item.path}
          >
            {item.label}
          </Link>
        ))}
      </div>
      {/* logpo */}
      <div className="w-1/3 hidden md:inline md:text-center  ">Jashan</div>

      {/* social links */}
      <div className="w-1/3 md:flex flex items-center justify-center gap-4">
        <Link href="https://github.com/jashanpreet92136">
          <Image
            src="/github.png"
            alt=""
            width={30}
            height={30}
            className="rounded-[50%]"
          />
        </Link>
        <Link href="/linkedin">
          <Image
            src="/linkedin.png"
            alt=""
            width={30}
            height={30}
            className="rounded-[50%]"
          />
        </Link>
      </div>
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden relative z-50 w-8 h-7 flex flex-col justify-between pointer"
      >
        <motion.div
          variants={top}
          animate={open ? "opened" : "closed"}
          className="w-8 h-1 bg-black rounded-md  origin-left "
        />
        <motion.div
          variants={middle}
          animate={open ? "opened" : "closed"}
          className="w-8 h-1 bg-black rounded-md  "
        />
        <motion.div
          variants={bottom}
          animate={open ? "opened" : "closed"}
          className="w-8 h-1 bg-black rounded-md origin-left "
        />
      </button>
      {open && (
        <motion.div
          variants={links}
          animate={"opened"}
          initial={"closed"}
          className=" z-30  md:hidden flex flex-col justify-center w-screen h-screen bg-black text-white items-center absolute top-0 right-0 gap-8 "
        >
          {navLinks.map((item) => (
            <motion.div key={item.label} variants={items}>
              <Link onClick={() => setOpen(false)} href={item.path}>
                {item.label}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
