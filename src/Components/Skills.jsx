import React from "react";
import { motion } from "framer-motion";
import {
  FaJava,
  FaPython,
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaFlask, // JMeter
  FaLinux,
  FaServer, // Jenkins fallback icon
} from "react-icons/fa";
import {
  SiMongodb,
  SiJavascript,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiExpress,
  SiSelenium,
  SiSonarqube,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", level: 90, icon: <FaJava className="text-orange-600" /> },
      { name: "Python", level:90, icon: <FaPython className="text-yellow-500" /> },
      { name: "JavaScript", level: 88, icon: <SiJavascript className="text-yellow-400" /> },
    ],
  },
  {
    title: "MERN Stack",
    skills: [
      { name: "MongoDB", level: 80, icon: <SiMongodb className="text-green-600" /> },
      { name: "Express.js", level: 75, icon: <SiExpress className="text-gray-700" /> },
      { name: "React", level: 90, icon: <FaReact className="text-blue-500" /> },
      { name: "Node.js", level: 85, icon: <FaNodeJs className="text-green-500" /> },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML", level: 95, icon: <FaHtml5 className="text-orange-500" /> },
      { name: "CSS", level: 90, icon: <FaCss3Alt className="text-blue-600" /> },
    ],
  },
  {
    title: "Data Science Libraries",
    skills: [
      { name: "NumPy", level: 80, icon: <SiNumpy className="text-blue-400" /> },
      { name: "Pandas", level:90, icon: <SiPandas className="text-indigo-500" /> },
      { name: "Scikit-Learn", level: 75, icon: <SiScikitlearn className="text-yellow-600" /> },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Docker", level: 75, icon: <FaDocker className="text-blue-400" /> },
      { name: "Git", level: 85, icon: <FaGitAlt className="text-red-500" /> },
      { name: "Linux", level: 80, icon: <FaLinux className="text-black" /> },
      { name: "Jenkins", level: 70, icon: <FaServer className="text-red-600" /> }, // Jenkins
    ],
  },
  {
    title: "Testing Tools",
    skills: [
      { name: "Selenium", level: 80, icon: <SiSelenium className="text-green-500" /> },
      { name: "JMeter", level: 75, icon: <FaFlask className="text-pink-600" /> },
      { name: "SonarQube", level: 70, icon: <SiSonarqube className="text-blue-600" /> },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 bg-gray-100 text-center">
      <motion.h2
        className="text-3xl font-bold mb-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Skills & Proficiency
      </motion.h2>

      <div className="max-w-6xl mx-auto px-4 grid gap-12">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: catIndex * 0.1 }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">{category.title}</h3>

            <div className="grid gap-6 md:grid-cols-2">
              {category.skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="bg-white rounded-xl shadow-md p-4 flex flex-col hover:shadow-lg hover:scale-[1.02] transition-transform duration-200"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{skill.icon}</span>
                      <h4 className="text-lg font-semibold">{skill.name}</h4>
                    </div>
                    <span className="text-sm text-gray-500">{skill.level}%</span>
                  </div>

                  <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                    <motion.div
                      className="h-3 bg-green-500"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1 }}
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
