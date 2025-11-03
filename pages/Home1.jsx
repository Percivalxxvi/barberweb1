import React from 'react'
import '../src/App.css'
import Slide1 from '../components/Slide1';
import Slide2 from '../components/Slide2';
import Moreserv from '../components/Moreserv';
import { Scissors } from "lucide-react";
import { SprayCan } from "lucide-react";
import Slide3 from '../components/Slide3';
import Navpc from '../components/Navpc';
import Navmob from '../components/Navmob';
import Footer from '../components/Footer';

const Home1 = () => {


  return (
    <div className="font-sans-[Poppins] overflow-x-hidden">
      <div className='flex flex-col lg:h-screen h-80 bg-[url("../src/assets/barberhero.jpg")] bg-center center bg-cover bg-fixed'>
        <div className="flex flex-col lg:h-screen h-80  justify-center items-center text-center gap-5 bg-[rgba(55,55,55,0.5)]">
          <Navpc />
          <Navmob/>
          <h1 className="lg:text-5xl text-4xl text-white">
            More Than Just A Haircut
          </h1>
          <p className="lg:text-xl text-[12px] lg:flex hidden text-white">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta
            veritatis in <br /> tenetur doloremque, maiores doloribus officia
            iste. Dolores.
          </p>
          <button className="h-10 bg-red-500 px-5 rounded-3xl text-white lg:flex hidden">
            LEARN MORE
          </button>
        </div>
      </div>

      <div className="flex lg:h-[90vh] lg:flex-row flex-col-reverse items-center justify-between lg:px-52 lg:pb-0 pb-5">
        <div className="lg:h-[80%] lg:w-[45%] h-70 w-4/4">
          <img
            className="h-4/4 w-4/4 object-contain"
            src="https://preview.colorlib.com/theme/barberz/images/img_1.jpg"
            alt=""
          />
        </div>
        <div className="lg:flex hidden justify-center items-center flex-col h-40 w-40 bg-[#dc3545] rounded-full mb-[-340px] absolute z-10 ml-105">
          <h1 className="text-center text-5xl text-white">3</h1>
          <p className="text-center text-white">
            years in <br /> excellent service
          </p>
        </div>
        <div className="flex flex-col text-center items-center justify-center lg:gap-5 gap-3 lg:w-[40%] w-[95%] pb-2">
          <h1 className="text-5xl text-[#dc3545]">
            Welcome To <br /> Barberz!
          </h1>
          <Scissors color="gray" size={25} />
          <p className="text-2xl lg:mb-10">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure
            nesciunt nemo vel earum maxime neque!
          </p>
          <button className="h-10 bg-[#dc3545] rounded-3xl text-white w-40">
            LEARN MORE
          </button>
        </div>
      </div>

      <div className="lg:h-fit h-fit bg-[#f6f5f5] flex flex-col items-center justify-center gap-5 pt-5 pb-3">
        <div className="text-center gap-5 flex flex-col items-center justify-center">
          <h1 className="text-5xl text-[#dc3545]">Services & Pricing</h1>
          <Scissors color="gray" size={25} />
          <p className="text-2xl">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure{" "}
            <br />
            nesciunt nemo vel earum maxime neque!
          </p>
          <div className="flex gap-2 items-center justify-center">
            <button className="h-10 bg-[#dc3545] rounded-3xl text-sm text-white px-6">
              PREV
            </button>
            <button className="h-10 bg-[#dc3545] rounded-3xl text-sm text-white px-6">
              NEXT
            </button>
          </div>
        </div>
        <div className="h-fit bg-[#f6f5f5] w-full lg:flex hidden gap-5 items-baseline justify-center pt-3 pb-5">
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
                    <p className="">$54.00</p>{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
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
                    <p className="">$54.00</p>{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-fit bg-white lg:w-1/4 w-4/4">
            <img
              className="h-65 w-4/4 object-cover"
              src="https://preview.colorlib.com/theme/barberz/images/img_3.jpg"
              alt=""
            />
            <div className="mt-8 ml-8 mr-8 mb-8 flex flex-col gap-8">
              <h1 className="text-3xl text-[#dc3545]">Hair Scalp Care</h1>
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
                    <p className="">$54.00</p>{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Slide1 />

      <div className="lg:h-fit h-fit bg-[#ffffff] flex flex-col items-center justify-center gap-5 pt-5">
        <div className="text-center gap-5 flex flex-col justify-center items-center">
          <h1 className="text-5xl text-[#dc3545]">More Hair Styles</h1>
          <Scissors color="gray" size={25} />
          <p className="text-2xl pb-2">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure{" "}
            <br />
            nesciunt nemo vel earum maxime neque!
          </p>
        </div>
        <div className="h-fit bg-[#f6f5f5] w-full lg:flex hidden gap-5 items-baseline justify-center pt-3 pb-5">
          <div className="h-fit bg-white w-1/4">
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
          <div className="h-fit bg-white w-1/4">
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
          <div className="h-fit bg-white w-1/4">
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
      </div>

      <Slide2 />

      <div className='lg:h-220 h-fit bg-amber-200 flex flex-col items-center justify-center bg-[url("https://preview.colorlib.com/theme/barberz/images/img_2.jpg")] bg-center bg-no-repeat bg-cover bg-fixed'>
        <div className="bg-[rgba(55,55,55,0.5)] h-4/4 w-full flex flex-col items-center justify-center pt-1">
          <div className=" text-center gap-4 flex flex-col pb-10 items-center justify-center">
            <h1 className="text-5xl text-[#dc3545]">More Hair Styles</h1>
            <Scissors color="#dc3545" size={25} />
            <p className="text-2xl pb-2 text-white">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure{" "}
              <br />
              nesciunt nemo vel earum maxime neque!
            </p>
          </div>
          <div className="h-fit w-full flex lg:flex-row flex-col gap-8 items-center justify-center mb-8">
            <Moreserv
              txt={"Hair Cut"}
              icon={<Scissors color="white" size={50} />}
            />
            <Moreserv
              txt={"Facial & Body Care"}
              icon={<SprayCan color="white" size={50} />}
            />
            <Moreserv
              txt={"Massages"}
              icon={<Scissors color="white" size={50} />}
            />
          </div>
          <div className="h-fit w-full flex lg:flex-row flex-col gap-8 items-center justify-center">
            <Moreserv
              txt={"Hair Cut"}
              icon={<SprayCan color="white" size={50} />}
            />
            <Moreserv
              txt={"Facial & Body Care"}
              icon={<Scissors color="white" size={50} />}
            />
            <Moreserv
              txt={"Massages"}
              icon={<SprayCan color="white" size={50} />}
            />
          </div>
        </div>
      </div>

      <div className="h-fit pt-15">
        <div className="text-center gap-5 flex flex-col justify-center items-center">
          <h1 className="text-5xl text-[#dc3545]">Our Top Clients Say</h1>
          <Scissors color="gray" size={25} />
          <p className="text-2xl pb-2">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure{" "}
            <br />
            nesciunt nemo vel earum maxime neque!
          </p>
        </div>
        <div className="h-fit bg-[#f6f5f5] w-full lg:flex hidden gap-5 items-baseline justify-center pt-3 pb-5">
          <div className="h-fit bg-white w-80">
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
          <div className="h-fit bg-white w-80">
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
          <div className="h-fit bg-white w-80">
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
      </div>

      <Slide3 />
      <Footer/>
    </div>
  );
}

export default Home1