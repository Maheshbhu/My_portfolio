import React from "react";
import { motion } from "framer-motion";
import myphoto from "../../assets/My_photo.jpeg";
import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <section
      id="about"
      className="pt-16 flex flex-col items-center text-center px-4 min-h-[70vh] bg-gradient-to-b from-gray-50 to-white"
    >
      {/* Profile Image */}
      <motion.img
        src={myphoto}
        alt="Mahesh Bhul"
        className="w-36 h-36 rounded-full shadow-lg border-4 border-blue-500"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      />

      {/* Name */}
      <motion.h2
        className="text-2xl sm:text-3xl font-bold mt-4 text-gray-800"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        Mahesh Bhul
      </motion.h2>

      {/* Typing animation for roles */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="text-sm sm:text-lg text-gray-700 mt-2 font-medium"
      >
        <TypeAnimation
          sequence={[
            "Java Developer 💻",
            1200,
            "Python Enthusiast 🐍",
            1200,
            "MERN Stack Developer ⚛️",
            1200,
            "DevOps Learner ⚙️",
            1200,
            "SQL & Database Analyst 🧮",
            1200,
            "AI & ML Explorer 🤖",
            1200,
          ]}
          speed={50}
          repeat={Infinity}
          wrapper="span"
        />
      </motion.div>

      {/* Description */}
      <motion.p
        className="max-w-xl mt-4 text-gray-700 text-sm sm:text-base leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        I’m a passionate developer building real-world projects using modern
        technologies and solving complex problems through code. Currently working at{" "}
        <span className="font-semibold text-blue-600">TCS</span>.
      </motion.p>

      {/* Floating animation for photo */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
            100% { transform: translateY(0px); }
          }
          img {
            animation: float 4s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
};

export default Hero;
