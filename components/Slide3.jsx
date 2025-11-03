import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";

const Slide3 = () => {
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
              src="https://preview.colorlib.com/theme/barberz/images/person_1.jpg"
              alt=""
            />
            <div className="mt-8 ml-8 mr-8 mb-8 flex flex-col gap-5">
              <h1 className="text-xl ">Mike Fisher</h1>
              <p className="text-xl text-black">
                "Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Voluptatem, deserunt eveniet veniam. Ipsam, nam, voluptatum"
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="h-fit bg-white w-4/4">
            <img
              className="h-65 w-4/4 object-cover"
              src="https://preview.colorlib.com/theme/barberz/images/person_2.jpg"
              alt=""
            />
            <div className="mt-8 ml-8 mr-8 mb-8 flex flex-col gap-5">
              <h1 className="text-xl ">Jean Stanley</h1>
              <p className="text-xl text-black">
                "Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Voluptatem, deserunt eveniet veniam. Ipsam, nam, voluptatum"
              </p>
            </div>
          </div>
        </div>

        <div>
          {" "}
          <div className="h-fit bg-white w-4/4">
            <img
              className="h-65 w-4/4 object-cover"
              src="https://preview.colorlib.com/theme/barberz/images/person_3.jpg"
              alt=""
            />
            <div className="mt-8 ml-8 mr-8 mb-8 flex flex-col gap-5">
              <h1 className="text-xl ">Katie Rose</h1>
              <p className="text-xl text-black">
                "Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Voluptatem, deserunt eveniet veniam. Ipsam, nam, voluptatum"
              </p>
            </div>
          </div>
        </div>
      </Slider>
    </div>
  );
};

export default Slide3;
