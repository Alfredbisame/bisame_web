"use client"
import Image from 'next/image';
import { FaArrowRight } from 'react-icons/fa';
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    title: "Bisame Banner",
    subtitle: "THE BEST PLACE TO PLAY",
    description: "Save up to 50% on select Xbox games. Get 3 months of PC Game Pass for $2 USD.",
    price: "₵7599",
    image: "/hero-img.png"
  },
  {
    title: "Tech Wonderland",
    subtitle: "UNLEASH INNOVATION",
    description: "Experience next-gen gadgets with 40% off on premium electronics. Plus get free shipping on orders over $100.",
    price: "₵7999",
    image: "/xbox-w.jpeg"
},
{
    title: "Smart Living",
    subtitle: "FUTURE IS HERE",
    description: "Transform your home with cutting-edge smart devices. Bundle deals up to 35% off with extended warranty.",
    price: "₵6599",
    image: "/slide-2.jpeg"
}
];

const MainBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const handleSlideChange = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);
  
  return (
    <div className="bg-gray-100 p-8 rounded-sm col-span-2 w-full h-full">
      <div className="flex justify-between items-center">
        <motion.div 
          className="flex-1"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center mb-4">
          <div className="w-6 h-[2px] bg-blue-500 mr-4"></div>
          <span className="text-blue-500 text-sm font-semibold">{slides[currentSlide].subtitle}</span>
        </div>
                  
        <h1 className="text-3xl font-bold mb-2">{slides[currentSlide].title}</h1>
        <p className="text-gray-600 mb-2 max-w-md whitespace-pre-wrap break-words">
          {slides[currentSlide].description}
        </p>

          <button className="bg-orange-500 text-white px-4 py-2 my-6 rounded-md transition-all duration-300 hover:bg-orange-600 flex items-center">
            SHOP NOW
            <FaArrowRight className="ml-2" />
          </button>
         
          <div className="flex items-center mt-8">
            {slides.map((_, index) => (
              <button
                key={`slide-${index}`}
                onClick={() => handleSlideChange(index)}
                className={`h-2 w-2 rounded-full mr-2 transition-all duration-300 ${
                  currentSlide === index ? 'bg-black w-4' : 'bg-gray-400'
                }`}
              />
            ))}
          </div>
        </motion.div>

        <div className="relative">
          <motion.div 
            className="absolute -top-2 right-0 flex items-center justify-center bg-blue-500 text-white text-xl font-bold rounded-full h-16 w-16 z-10"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {slides[currentSlide].price}
          </motion.div>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <Image
                src={slides[currentSlide].image}
                alt="Xbox console and controller"
                width={250}
                height={400}
                className="h-64 object-cover flex items-center"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default MainBanner;
