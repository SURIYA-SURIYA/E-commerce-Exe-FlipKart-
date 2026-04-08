import React from 'react'
import HomeApplianceImageslider from '../components/HomeApplianceImageslider';
import HomeApplianceSlider from '../components/HomeApplianceSlider'
import HomeProducts from '../components/HomeProducts';
import Sponsered from '../components/Sponsered';
import Footer from '../components/Footer';

function HomeAppliances ()  {
  const sliderImages = [
   "Images/Luex1.jpg",
   "Images/Luxe2.jpg",
   "Images/Luxe3.jpg",

  ];
  return (
    <>
    <div className='flex w-full h-40 bg-blue-500'>
      <div className='w-100 h-30 bg-blue-300 m-4 rounded border-2 border-blue-800'>
          <p className='px-4 py-2 text-blue-800 text-2xl font-bold'>Delivery</p>
          <p className='px-4 text-white'>As Fast as Four hours</p>
          <p className='px-4 text-white'>Login To Check slots</p>
      </div>
    </div>
    
    <HomeApplianceImageslider  images={sliderImages}  />
    <HomeApplianceSlider />
    <HomeProducts />
    <Sponsered />
    <Footer />
    </>
  )
}

export default HomeAppliances
