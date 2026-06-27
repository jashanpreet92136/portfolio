"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { FaArrowDown } from "react-icons/fa";
import Image from "next/image";
const portPage = () => {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const items = [
    {
      id: 1,
      color: "from-pink-300 to-blue-300",
      title: "Restaurant Ordering App",
      desc: "A full-stack restaurant web application where users can browse menu items, add food to cart, place orders, and complete payments using Stripe. It includes a smooth cart experience, secure checkout flow, and responsive design for mobile and desktop users.",
      img: "/home1.png",
      link: "https://restaurant-app-rho-one.vercel.app/login",
    },
    {
      id: 2,
      color: "from-blue-300 to-violet-300",
      title: "Next.js Medium Blog",
      desc: "A modern blog platform built with Next.js where users can read and explore articles with a clean UI. It features dynamic routing, responsive design, and optimized performance for fast content delivery. Designed to simulate a Medium-like reading experience.",
      img: "/homepage1.png",
      link: "https://lama.dev",
    },
    {
      id: 3,
      color: "from-violet-300 to-red-300",
      title: "Admin Dashboard UI",
      desc: "A modern admin dashboard frontend built with a focus on data visualization and management. Users can perform CRUD operations for products and users, track revenue, monitor total products and users, and view business insights through interactive bar charts and pie charts. Designed with a clean, responsive interface and an intuitive user experience.",
      img: "/dash1.png",
      link: "https://blog-app-zeta-tan.vercel.app",
    },
  ];
  return (
    <motion.div
      animate={{ y: 0 }}
      initial={{ y: "-200vh" }}
      transition={{ duration: "1" }}
      className="h-full"
    >
      <div className="h-[600vh] relative " ref={ref}>
        <div className="w-screen h-[calc(100vh-3rem)] md:gap-4 gap-2 flex items-center justify-center text-center md:text-6xl text-4xl lg:text-7xl">
          My work
          <FaArrowDown />
        </div>
        <div className="sticky top-0 flex h-screen gap-4 items-center overflow-hidden ">
          <motion.div style={{ x }} className="flex">
            <div className="h-screen w-screen flex items-center justify-center bg-linear-to-r from-red-100 to-pink-300" />
            {items.map((item) => (
              <div
                key={item.id}
                className={`h-screen w-screen  flex  justify-center items-center bg-linear-to-r ${item.color}`}
              >
                <div className="flex flex-col  gap-6  ml-8">
                  <h1 className=" underline-sm md:text-5xl text-3xl text-white font-bold ">
                    {item.title}
                  </h1>
                  <div className="relative  w-70 h-34 md:w-96 md:h-64 lg:w-120 lg:h-58">
                    <Image
                      src={item.img}
                      fill
                      className="object-contain"
                      alt=""
                    />{" "}
                  </div>
                  <div className="md:w-[50%] w-[90%]">
                    <p className="md:text-md text-sm font-light text-white  ">
                      {item.desc}
                    </p>
                  </div>
                  <Link href={item.link}>
                    <button className="lg:py-3 ml-2  px-3 py-2 lg:px-5 text-black hover:scale-120 bg-white rounded-md">
                      See Demo
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default portPage;
