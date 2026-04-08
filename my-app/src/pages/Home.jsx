import React from 'react'
import './Home.css';
import "font-awesome/css/font-awesome.min.css";
import TopNav from '../components/TopNav';
import Sidebar from '../components/Sidebar';
import ImageSlider from "../components/ImageSlider";
import CardSlider from '../components/Cardslide';
import HomeApplianceSlider from '../components/HomeApplianceSlider';
import ToysSlider from '../components/ToysSlider';
import Footer from '../components/Footer';



const Home = () => {
  const sliderImages = [
   "Images/Luex1.jpg",
   "Images/Luxe2.jpg",
   "Images/Luxe3.jpg",

  ];
  return (
    <>
    <TopNav />
     <Sidebar />
     <div className="  bg-gray-100 min-h-screen">
      

      <ImageSlider images={sliderImages} />

    </div>

     <CardSlider />
     <HomeApplianceSlider />
     <ToysSlider />
     <Footer />
    </>
  )
}

export default Home





//My e-Commerece website name is Luxe and
// create a the webdesign with amazon formate with create the design