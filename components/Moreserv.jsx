import React from 'react'
import { Scissors } from "lucide-react";
import { SprayCan } from "lucide-react";

const Moreserv = ({txt, icon}) => {
  return (
    <div className="h-70 w-90 flex flex-col items-center justify-center gap-3">
      <div className="h-25 w-25 rounded-full bg-[#dc3545] flex items-center justify-center">
        {icon}
      </div>
      <div className="text-center w-[95%]">
        <h1 className="text-2xl text-white">{txt}</h1>
        <p className="text-white">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Obcaecati,
          laboriosam.
        </p>
      </div>
    </div>
  );
}

export default Moreserv