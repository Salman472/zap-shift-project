import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import bannder1 from "../../../assets/banner/banner1.png";
import bannder2 from "../../../assets/banner/banner2.png";
import bannder3 from "../../../assets/banner/banner3.png";
import { MoveUpRight } from "lucide-react";
const Banner = () => {
  return (
    <Carousel
    autoPlay={true}
    infiniteLoop={true}
    showArrows={true}
    >
      <div className="relative w-full">
      
        <img src={bannder1} className="w-full h-auto" />

       
        <div className="absolute bottom-0 left-0 w-full flex items-center p-4  lg:mb-16 gap-2 lg:ml-19">
          <button className="bg-primary px-8 py-3 rounded-4xl">Track Your Parcel</button>
          <MoveUpRight className="bg-secondary p-5 rounded-full text-white ml-2 font-bold cursor-pointer" />
          <button className="signin">Be A Rider</button>
        </div>
      </div>
      <div className="relative w-full">
      
        <img src={bannder2} className="w-full h-auto" />

       
        <div className="absolute bottom-0 left-0 w-full flex items-center p-4  lg:mb-16 gap-2 lg:ml-19">
          <button className="bg-primary px-8 py-3 rounded-4xl">Track Your Parcel</button>
          <MoveUpRight className="bg-secondary p-5 rounded-full text-white ml-2 font-bold cursor-pointer" />
          <button className="signin">Be A Rider</button>
        </div>
      </div>
      <div className="relative w-full">
      
        <img src={bannder3} className="w-full h-auto" />

       
        <div className="absolute bottom-0 left-0 w-full flex items-center p-4  lg:mb-16 gap-2 lg:ml-19">
          <button className="bg-primary px-8 py-3 rounded-4xl">Track Your Parcel</button>
          <MoveUpRight className="bg-secondary p-5 rounded-full text-white ml-2 font-bold cursor-pointer" />
          <button className="signin">Be A Rider</button>
        </div>
      </div>


      
    </Carousel>
  );
};

export default Banner;
