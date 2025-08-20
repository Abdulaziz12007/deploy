import React from 'react'
import Rasm from '../assets/Rasm1.png'
import Play from '../assets/Play.png'

const Header = () => {
  return (
    <header className='bg-[#FAFAFA]'>
        <div className=" min-h-screen flex flex-col items-center justify-center">
      <nav className="w-full flex items-center justify-between py-4 px-8">
        <div className="text-2xl font-bold text-black flex items-center gap-2">
          <span className="bg-green-500 text-white px-2 py-1 rounded">F</span>
          FOODI
        </div>
        <ul className="flex items-center gap-8 text-gray-700 font-medium">
          <li className="text-black hover:text-[#39DB4A] transition-all duration-[500ms]"> <a href="#">Home</a></li>
          <li className="text-black hover:text-[#39DB4A] transition-all duration-[500ms]"> <a href="#">Menu ▾</a></li>
          <li className="text-black hover:text-[#39DB4A] transition-all duration-[500ms]"> <a href="#">Services ▾</a></li>
          <li className="text-black hover:text-[#39DB4A] transition-all duration-[500ms]"> <a href="#">Offers</a></li>
        </ul>
        <div className="flex items-center gap-6">
          <button className="text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 cursor-pointer" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z" />
            </svg>
          </button>
          <button className="bg-green-500 text-white px-5 py-2 rounded-full font-medium hover:bg-green-600 cursor-pointer shadow-lg shadow-green-500/50 transition-all duration-[500ms]">
            Contact
          </button>
        </div>
      </nav>

      <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center justify-between px-8 py-16">
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl font-bold leading-tight text-gray-900">
            Dive into Delights <br /> Of Delectable <span className="text-green-500">Food</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-md">
            Where Each Plate Weaves a Story of Culinary Mastery and Passionate Craftsmanship
          </p>
          <div className="flex items-center gap-6">
            <button className="bg-green-500 text-white px-6 py-3 rounded-full font-medium hover:bg-green-600 shadow-lg shadow-green-500/50 transition-all duration-[500ms] cursor-pointer">
              Order Now
            </button>
            <button className="flex items-center gap-2 text-gray-800 font-medium">
              <span>Watch Video</span>
              <span className="w-10 h-10 flex items-center justify-center bg-white shadow rounded-full cursor-pointer">
                <img src={Play} alt="Rasm" />
              </span>
            </button>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center relative mt-12 md:mt-0">
          <img src={Rasm} alt="" />
        </div>
      </div>

      <div className="text-center py-12">
        <p className="text-red-400 font-bold uppercase tracking-wide">
          Customer Favorites
        </p>
        <h2 className="text-6xl font-bold text-gray-900">Popular Categories</h2>
      </div>
    </div>
    </header>
  )
}

export default Header