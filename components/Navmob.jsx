import React from 'react'
import { Link } from "react-router-dom";

const Navmob = () => {
  return (
    <div className="top-0 absolute text-white w-full h-20 flex lg:hidden flex-col items-center justify-center">
      <h1 className="text-2xl text-left w-full ml-2">BARBERZ</h1>
      <div className="gap-3 flex">
        <Link className="hover:text-[#dc3545]">Home</Link>
        <Link className="hover:text-[#dc3545]">Services</Link>
        <Link className="hover:text-[#dc3545]">Barber Shop</Link>
        <Link className="hover:text-[#dc3545]">About</Link>
        <Link className="hover:text-[#dc3545]">Blog</Link>
        <Link className="hover:text-[#dc3545]">Contact</Link>
      </div>
    </div>
  );
}

export default Navmob