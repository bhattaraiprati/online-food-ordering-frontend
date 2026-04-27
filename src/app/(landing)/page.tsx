import Image from "next/image";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturedRestaurant from "./components/FeaturedRestaurant";
import CuisineCategories from "./components/CuisineCategories";
import { App } from "antd";
import AppFeatures from "./components/AppFeatures";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
    {/* <Navbar/> */}
    <div className="bg-[#f5f2f2] min-h-screen">
    <HeroSection/>
    <FeaturedRestaurant/>
    <CuisineCategories/>
    <AppFeatures/>
 {/* <Footer/> */}

    </div>
    </>
  );
}
