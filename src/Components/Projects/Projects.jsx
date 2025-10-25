import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
// Font Awesome

// Simple Icons (Si)
import { 
  SiJavascript, 
  SiPython, 
  SiHtml5, 
  SiCss3, 
  SiReact, 

  SiMongodb, 
 
} from "react-icons/si";

const Projects = () => {
    const[repos,setRepos]=useState([]);
    const[filter,setFilter]=useState("All")
    const username="Maheshbhu"

    useEffect(()=>{
        fetch(`https://api.github.com/users/${username}/repos`).then((res)=>res.json()).then((data)=>{
const soretd=data.sort((a,b)=>new Date(b.updated_at)-new Date(a.updated_at))
setRepos(soretd)

        })
    },[])
    const languages=["All",...new Set(repos.map((r)=>r.language).filter(Boolean))]
    console.log(languages)
    const filtered=filter==="All"?repos:repos.filter((r)=>r.language===filter)


  const languageIcons = {
  JavaScript: <SiJavascript className="text-yellow-400 w-6 h-6" />,
  Python: <SiPython className="text-blue-500 w-6 h-6" />,

  HTML: <SiHtml5 className="text-orange-500 w-6 h-6" />,
  CSS: <SiCss3 className="text-blue-600 w-6 h-6" />,
  React: <SiReact className="text-blue-400 w-6 h-6" />,

  MongoDB: <SiMongodb className="text-green-600 w-6 h-6" />,
};

  return (
    <div>
      <section id="projects" className='py-16 text-center'>
              <motion.h2
        className="text-3xl font-bold mb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        My GitHub Projects
      </motion.h2>
      <select onChange={(e)=>setFilter(e.target.value)} value={filter} className='border px-3 py-2 rounded'>
        {languages.map((lang)=>(
            <option key={lang}>{lang}</option>
        ))}
      </select>
       
      <div className="grid md:grid-cols-3 gap-6 px-6 mt-3">
        {filtered.map((repo, index) => (
          <motion.div
            key={repo.id}
            className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <h3 className="text-xl font-semibold">{repo.name}</h3>
 {languageIcons[repo.language] || <span className="text-gray-400">❓</span>}
    <span>{repo.language || "Unknown"}</span>
            <p className="mt-2 text-gray-700 line-clamp-3">
              {repo.description || "No description provided"}
            </p>
            <div className="mt-4 flex justify-between">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 underline"
              >
               <FaGithub></FaGithub>
              </a>
              <span className="text-gray-400 text-sm">
                ⭐ {repo.stargazers_count}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      </section>
    </div>
  )
}

export default Projects
