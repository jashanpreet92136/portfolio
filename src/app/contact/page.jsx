"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
const ContactPage = () => {
  const text = "Say Hello!";
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
    console.log("FORM SUBMITTED 🚀");
    console.log(form.current);
    e.preventDefault();
    setError(false);
    setSuccess(false);

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_SERVICE_ID,
        process.env.NEXT_PUBLIC_TEMPLATE_ID,
        form.current,
        process.env.NEXT_PUBLIC_PUBLIC_KEY,
      )
      .then((result) => {
        console.log("SUCCESS:", result);
        setSuccess(true);
        form.current.reset();
      })
      .catch((err) => {
        console.error("EMAILJS ERROR:", err);
        setError(true);
      });
    // .then(
    //   () => {
    //     setSuccess(true);
    //     form.current.reset();
    //   },
    //   () => {
    //     console.error("EMAILJS ERROR:", err);
    //     setError(true);
    //   },
    // );
  };
  return (
    <motion.div
      animate={{ y: 0 }}
      initial={{ y: "-200vh" }}
      transition={{ duration: "1" }}
      className="h-calc[(100vh-3rem)]"
    >
      <div className="h-full flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-40 lg:py-10">
        <div className=" lg:w-1/2  flex items-center justify-center lg:text-5xl ">
          <div>
            {text.split("").map((letter, index) => (
              <motion.span
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.1,
                }}
                key={index}
              >
                {letter}
              </motion.span>
            ))}
            😊
          </div>
        </div>
        <form
          onSubmit={sendEmail}
          ref={form}
          className="h-1/2 md:h-full  lg:w-1/2 bg-red-50 rounded-xl text-xl flex flex-col md:py-12  gap-4 p-10"
        >
          <span>Dear Jashan,</span>
          <textarea
            rows={4}
            className="bg-transparent border-b-2 border-b-black outline-none resize-none"
            name="user_message"
          />
          <span>My mail address is:</span>
          <input
            name="user_email"
            type="text"
            className="bg-transparent border-b-2 border-b-black outline-none"
          />
          <span>Regards</span>
          <button className="bg-purple-200 rounded font-semibold md:mt-4 text-gray-600 p-4">
            Send
          </button>
          {success && (
            <span className="text-green-600 font-semibold">
              Your message has been sent successfully!
            </span>
          )}
          {error && (
            <span className="text-red-600 font-semibold">
              Something went wrong!
            </span>
          )}
        </form>
      </div>
    </motion.div>
  );
};

export default ContactPage;
