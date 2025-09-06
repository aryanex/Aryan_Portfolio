"use client"; 

import Image from 'next/image';
import React from 'react';

type Props = {
  image: string;
  title: string;
  company: string;
  description: string;
};

const Certification = ({ image, title, company, description }: Props) => {
  return (
    <div className="card flex flex-col gap-[33px] w-[270px] sm:min-w-[436px] px-[33px] py-[27px] hover:scale-105 duration-300 ease-in-out">
      {/* centered larger certificate image */}
      <div className="w-full h-48 sm:h-64 relative flex items-center justify-center">
        <Image
          src={image}
          alt={`Certificate of ${title}`}
          fill
          style={{ objectFit: 'contain' }}
          sizes="(min-width: 640px) 436px, 270px"
        />
      </div>

      {/* title below image, company smaller under title */}
      <div className="flex flex-col items-center text-center">
        <p className="text-base sm:text-lg font-semibold">{title}</p>
        <p className="text-sm text-[#777] mt-1">{company}</p>
      </div>

      {/* description at the bottom */}
      <p className="text-xs sm:text-sm text-center">{description}</p>
    </div>
  );
};

export default Certification;
