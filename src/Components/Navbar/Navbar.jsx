import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='bg-white shadow-md fixed top-0 w-full z-50'>
<div className='container mx-auto px-6 py-4 flex justify-between items-center'>
    <h1 className='text-2xl font-bold text-blue-600'>Mahesh Bhul</h1>
    <div className='space-x-6 text-gray-600'>
 <a href="#skills" className="hover:text-blue-500">Skills</a>
          <a href="#projects" className="hover:text-blue-500">Projects</a>
          <a href="#contact" className="hover:text-blue-500">Contact</a>
    </div>
</div>
      </nav>
    </div>
  )
}

export default Navbar
