import React from 'react'
import { Link } from 'react-router-dom'

const Navpc = () => {
  return (
    <div className="top-0 absolute text-white w-full h-20 lg:flex hidden items-center justify-between pl-50 pr-50">
      <h1 className="text-3xl">BARBERZ</h1>
      <div className="gap-8 flex">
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

export default Navpc