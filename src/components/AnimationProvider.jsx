"use client";
import { AnimatePresence, easeOut } from "framer-motion";
import React from "react";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
const AnimationProvider = ({ children }) => {
  const path = usePathname();
  return (
    <AnimatePresence mode="wait">
      <div
        key={path}
        className="w-screen  bg-linear-to-b from-blue-100 to-red-100   "
      >
        <motion.div
          animate={{ height: "0vh" }}
          exit={{ height: "120vh" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-screen  fixed h-screen bg-black rounded-b-[100px] z-40"
        />
        <motion.div
          exit={{ opacity: 0 }}
          animate={{ opacity: 0 }}
          initial={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className=" w-fit  m-auto top-0 left-0 right-0 bottom-0 text-7xl cursor-default fixed h-fit text-white  z-50"
        >
          {path.substring(1)}
        </motion.div>
        <motion.div
          initial={{ height: "120vh" }}
          animate={{ height: "0vh", transition: { delay: 0.5 } }}
          className=" w-screen  h-screen fixed bg-black rounded-t-[100px] bottom-0 z-30 "
        />
        <Navbar />
        {children}
      </div>
    </AnimatePresence>
  );
};

export default AnimationProvider;
