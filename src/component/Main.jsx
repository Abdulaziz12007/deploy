import React from 'react'
import Taom1 from '../assets/Taom1.png'
import Taom2 from '../assets/Taom2.png'
import Taom3 from '../assets/Taom3.png'

const Main = () => {
  return (
    <div className='bg-[#FAFAFA]'>
    <div className="max-w-6xl mx-auto px-4 py-12 bg-[#FAFAFA]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"> 
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-all"> 
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-3"> 
            <img src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png" alt="Main Dish" className="w-12 h-12" /> 
          </div> <h3 className="font-semibold">Main Dish</h3> <p className="text-gray-500 text-sm">(86 dishes)</p> 
        </div> 
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-all"> 
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-3"> 
                <img src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png" alt="Break Fast" className="w-12 h-12" /> 
              </div> <h3 className="font-semibold">Break Fast</h3> <p className="text-gray-500 text-sm">(12 break fast)</p> 
        </div> 
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-all"> 
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-3"> 
                  <img src="https://cdn-icons-png.flaticon.com/512/1046/1046786.png" alt="Dessert" className="w-12 h-12" /> 
                </div> <h3 className="font-semibold">Dessert</h3> <p className="text-gray-500 text-sm">(48 dessert)</p> 
        </div> 
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-all"> 
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-3"> 
                <img src="https://cdn-icons-png.flaticon.com/512/415/415733.png" alt="Browse All" className="w-12 h-12" /> 
            </div> <h3 className="font-semibold">Browse All</h3> <p className="text-gray-500 text-sm">(255 items)</p> 
        </div> 
      </div> 
        <div className="mb-8 text-center"> 
                <p className="text-sm font-semibold text-red-500 uppercase">Special Dishes</p> 
                <h2 className="text-3xl font-bold mt-2"> Standout Dishes <br /> From Our Menu </h2> 
        </div> 
    <div className="grid md:grid-cols-3 gap-6"> 
        <div className="bg-white shadow-md rounded-2xl p-5 relative hover:shadow-xl transition-all"> 
            <div className="absolute top-3 right-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white cursor-pointer">♥</div> 
                <img src={Taom1} alt="Fattoush Salad" className="w-32 h-32 mx-auto rounded-full object-cover mb-4" /> 
                <h3 className="font-semibold text-lg">Fattoush Salad</h3> 
                <p className="text-gray-500 text-sm mb-4">Description of the item</p> 
          <div className="flex items-center justify-between"> 
                <span className="text-red-500 font-bold">$24.00</span> 
                <span className="flex items-center gap-1 text-yellow-500">⭐ 4.9</span> 
          </div> 
        </div> 
      <div className="bg-white shadow-md rounded-2xl p-5 relative hover:shadow-xl transition-all"> 
          <div className="absolute top-3 right-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white cursor-pointer">♥</div> 
                <img src={Taom2} alt="Vegetable Salad" className="w-32 h-32 mx-auto rounded-full object-cover mb-4" /> 
                <h3 className="font-semibold text-lg">Vegetable Salad</h3> <p className="text-gray-500 text-sm mb-4">Description of the item</p> 
      <div className="flex items-center justify-between"> 
                <span className="text-red-500 font-bold">$26.00</span> 
                <span className="flex items-center gap-1 text-yellow-500">⭐ 4.6</span> 
      </div> 
      </div> 
    <div className="bg-white shadow-md rounded-2xl p-5 relative hover:shadow-xl transition-all"> 
        <div className="absolute top-3 right-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white cursor-pointer">♥</div> 
               <img src={Taom3} alt="Egg Vegi Salad" className="w-32 h-32 mx-auto rounded-full object-cover mb-4" /> 
               <h3 className="font-semibold text-lg">Egg Vegi Salad</h3> 
                <p className="text-gray-500 text-sm mb-4">Description of the item</p> 
        <div className="flex items-center justify-between"> <span className="text-red-500 font-bold">$23.00</span>
                <span className="flex items-center gap-1 text-yellow-500">⭐ 4.5</span> 
        </div> 
    </div> 
    </div> 
    </div>
    </div>
  )
}

export default Main