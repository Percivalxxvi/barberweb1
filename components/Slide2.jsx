import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";


const Slide2 = () => {
     const settings = {
       dots: true,
       infinite: true,
       speed: 500,
       slidesToShow: 1,
       slidesToScroll: 1,
       autoplay: true,
     };

return (
  <div className="lg:hidden block">
    <Slider {...settings}>
      <div>
        {" "}
        <div className="h-fit bg-white w-4/4">
          <img
            className="h-65 w-4/4 object-cover"
            src="https://preview.colorlib.com/theme/barberz/images/img_1.jpg"
            alt=""
          />
          <div className="mt-8 ml-8 mr-8 mb-8 flex flex-col gap-5">
            <h1 className="text-xl ">Beard Shaving</h1>
            <p className="text-xl text-[#dc3545]">$50.00 only</p>
          </div>
        </div>
      </div>

      <div>
        <div className="h-fit bg-white w-4/4">
          <img
            className="h-65 w-4/4 object-cover"
            src="https://preview.colorlib.com/theme/barberz/images/img_2.jpg"
            alt=""
          />
          <div className="mt-8 ml-8 mr-8 mb-8 flex flex-col gap-5">
            <h1 className="text-xl ">Crew Cut</h1>
            <p className="text-xl text-[#dc3545]">$50.00 only</p>
          </div>
        </div>
      </div>

      <div>
        {" "}
        <div className="h-fit bg-white w-4/4">
          <img
            className="h-65 w-4/4 object-cover"
            src="https://preview.colorlib.com/theme/barberz/images/img_3.jpg"
            alt=""
          />
          <div className="mt-8 ml-8 mr-8 mb-8 flex flex-col gap-5">
            <h1 className="text-xl ">Beard Trim</h1>
            <p className="text-xl text-[#dc3545]">$50.00 only</p>
          </div>
        </div>
      </div>
    </Slider>
  </div>
);
}

export default Slide2