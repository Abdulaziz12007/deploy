import React from 'react'
import Shef from '../assets/sheef.png'
import Image1 from '../assets/image1.png'
import Image2 from '../assets/image2.png'
import Image3 from '../assets/image3.png'
import Image4 from '../assets/image4.png'

const Footer = () => {
  return (
    <div className="bg-[#FAFAFA]">
      <section className="w-full max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div className="flex justify-center">
          <div className="relative rounded-2xl p-4 w-[350px] h-[450px] flex items-center justify-center">
            <img src={Shef} alt="Chef" className="w-[466px] h-[600px] object-contain"/>
          </div>
        </div>

        <div>
          <p className="text-[#FF6868] text-sm uppercase font-semibold tracking-wide">Testimonials</p>
          <h2 className="font-bold text-4xl md:text-5xl mt-4 leading-snug">
            What Our Customers <br /> Say About Us
          </h2>
          <p className="text-gray-600 mt-6 text-lg">
            “I had the pleasure of dining at Foodi last night, and I'm still raving about the experience! 
            The attention to detail in presentation and service was impeccable.”
          </p>

          <div className="flex items-center mt-6 gap-3">
            <div className="flex -space-x-3">
              <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Customer" className="w-10 h-10 rounded-full border-2 border-white" />
              <img src="https://randomuser.me/api/portraits/men/46.jpg" alt="Customer" className="w-10 h-10 rounded-full border-2 border-white" />
              <img src="https://randomuser.me/api/portraits/women/47.jpg" alt="Customer" className="w-10 h-10 rounded-full border-2 border-white" />
            </div>
            <div>
              <p className="font-semibold">Customer Feedback</p>
              <p className="text-sm text-gray-500">⭐ 4.9 (18.6k Reviews)</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <p className="text-[#FF6868] text-sm uppercase font-semibold tracking-wide">Our Story & Services</p>
          <h2 className="font-bold text-4xl md:text-5xl mt-4">Our Culinary Journey And Services</h2>
          <p className="text-gray-600 mt-6 text-lg leading-relaxed">
            Rooted in passion, we curate unforgettable dining experiences and offer exceptional services, 
            blending culinary artistry with warm hospitality.
          </p>
          <button className="mt-6 bg-green-500 text-white rounded-full font-medium hover:bg-green-600 cursor-pointer shadow-lg shadow-green-500/50 transition-all duration-[500ms] px-6 py-3">
            Explore
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <img src={Image1} alt="" className='w-[64px] h-[64px]'/>
            <h3 className="font-semibold text-lg text-[#5FE26C]">Catering</h3>
            <p className="text-[#5FE26C] mt-2 text-sm">
              Delight your guests <br />
              with our flavors and <br />
              presentation
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <img src={Image2} alt="" className='w-[64px] h-[64px]'/>
            <h3 className="font-semibold text-lg text-[#5FE26C]">Fast Delivery</h3>
            <p className="text-[#5FE26C] mt-2 text-sm">
              We deliver your order <br />
              promptly to your door
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <img src={Image3} alt="" className='w-[64px] h-[64px]'/>
            <h3 className="font-semibold text-lg text-[#5FE26C]">Online Ordering</h3>
            <p className="text-[#5FE26C] mt-2 text-sm">
              Explore menu & order <br />
              with ease using our <br />
              Online Ordering
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
            <img src={Image4} alt="" className='w-[64px] h-[64px]'/>
            <h3 className="font-semibold text-lg text-[#5FE26C]">Gift Cards</h3>
            <p className="text-[#5FE26C] mt-2 text-sm">
              Give the gift of <br />
              exceptional dining with <br />
              Foodi Gift Cards
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Footer
