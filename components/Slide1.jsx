import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from 'react'
import Slider from "react-slick";


const Slide1 = () => {
     const settings = {
       dots: true,
       infinite: true,
       speed: 500,
       slidesToShow: 1,
       slidesToScroll: 1,
       autoplay: true,
     };
  return (
    <div className="relative h-fit block lg:hidden overflow-hidden">
      <div>
        <Slider {...settings}>
          <div>
            <div className="h-fit bg-white lg:w-1/4 w-4/4">
              <img
                className="h-65 w-4/4 object-cover"
                src="https://preview.colorlib.com/theme/barberz/images/img_1.jpg"
                alt=""
              />
              <div className="mt-8 ml-8 mr-8 mb-8 flex flex-col gap-8">
                <h1 className="text-3xl text-[#dc3545]">Haircut</h1>
                <div className="h-0.5 w-10 bg-[#dc3545]"></div>
                <div className=" flex flex-col gap-5">
                  <div className=" flex justify-between">
                    <div>
                      <p className="">Men's Cut</p>
                    </div>
                    <div>
                      <p className="">$29.00</p>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Men's Cut with Shampoo and Blow Dry</p>
                    </div>
                    <div>
                      <p className="">$10.00</p>{" "}
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Ladies Cut with Shampoo and Blow Dry</p>
                    </div>
                    <div>
                      <p className="">$32.00</p>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Head Shave</p>
                    </div>
                    <div>
                      <p className="">$23.00</p>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Hair Art</p>
                    </div>
                    <div>
                      <p className="pb-8">$54.00</p>{" "}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="h-fit bg-white lg:w-1/4 w-4/4">
              <img
                className="h-65 w-4/4 object-cover"
                src="https://preview.colorlib.com/theme/barberz/images/img_2.jpg"
                alt=""
              />
              <div className="mt-8 ml-8 mr-8 mb-8 flex flex-col gap-8">
                <h1 className="text-3xl text-[#dc3545]">Hair Styling</h1>
                <div className="h-0.5 w-10 bg-[#dc3545]"></div>
                <div className=" flex flex-col gap-5">
                  <div className=" flex justify-between">
                    <div>
                      <p className="">Shampoo</p>
                    </div>
                    <div>
                      <p className="">$29.00</p>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Blow Dry</p>
                    </div>
                    <div>
                      <p className="">$10.00</p>{" "}
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Iron</p>
                    </div>
                    <div>
                      <p className="">$32.00</p>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Brazillian Blow Out</p>
                    </div>
                    <div>
                      <p className="">$23.00</p>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Hair Art</p>
                    </div>
                    <div>
                      <p className="pb-8">$54.00</p>{" "}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="h-fit bg-white lg:w-1/4 w-4/4">
              <img
                className="h-65 w-4/4 object-cover"
                src="https://preview.colorlib.com/theme/barberz/images/img_2.jpg"
                alt=""
              />
              <div className="mt-8 ml-8 mr-8 mb-8 flex flex-col gap-8">
                <h1 className="text-3xl text-[#dc3545]">Hair Styling</h1>
                <div className="h-0.5 w-10 bg-[#dc3545]"></div>
                <div className=" flex flex-col gap-5">
                  <div className=" flex justify-between">
                    <div>
                      <p className="">Shampoo</p>
                    </div>
                    <div>
                      <p className="">$29.00</p>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Blow Dry</p>
                    </div>
                    <div>
                      <p className="">$10.00</p>{" "}
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Iron</p>
                    </div>
                    <div>
                      <p className="">$32.00</p>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Brazillian Blow Out</p>
                    </div>
                    <div>
                      <p className="">$23.00</p>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="">Hair Art</p>
                    </div>
                    <div>
                      <p className="pb-8">$54.00</p>{" "}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Slider>
      </div>
    </div>
  );
}

export default Slide1