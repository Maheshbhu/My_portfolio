import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 px-4 mt-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Name / Copyright */}
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm">&copy; {new Date().getFullYear()} Mahesh Bhul. All Rights Reserved.</p>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a
            href="https://github.com/Maheshbhu"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors text-2xl"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/mahesh-bhul/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors text-2xl"
          >
            <FaLinkedin />
          </a>
          <a
            href="azmaheshkumar@gmail.com"
            className="hover:text-red-500 transition-colors text-2xl"
          >
            <FaEnvelope />
          </a>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          className="flex gap-4 flex-wrap justify-center md:justify-end"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
